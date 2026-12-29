import { useSyncExternalStore } from 'react'

/** The smallest shared state that is safe with server rendering. */
export function createStore<T>(initial: T, onFirstRead?: () => T) {
  let state = initial
  let loaded = onFirstRead === undefined
  const listeners = new Set<() => void>()

  const get = () => {
    if (!loaded && typeof window !== 'undefined') {
      loaded = true
      state = onFirstRead!()
    }
    return state
  }
  const set = (next: T) => {
    get()
    state = next
    listeners.forEach((listener) => listener())
  }
  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }
  const use = () => useSyncExternalStore(subscribe, get, () => initial)
  return { get, set, subscribe, use }
}
