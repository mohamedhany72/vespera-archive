import { z } from 'zod'

import { apiClient } from './api-client'
import { createStore } from './store'

const sessionSchema = z
  .object({ user: z.object({ name: z.string(), email: z.string() }) })
  .nullable()

export type SessionUser = { name: string; email: string }
/** Undefined until the first answer, then null for a guest. */
type State = SessionUser | null | undefined

// Public pages are cached for everyone, so they never contain a name. The
// browser asks who is signed in once it has the page.
const store = createStore<State>(undefined)

export const useSession = store.use

export async function refreshSession() {
  try {
    const { data } = await apiClient.get<unknown>('/auth/get-session')
    const user = sessionSchema.parse(data)?.user ?? null
    store.set(user && { name: user.name, email: user.email })
    return user
  } catch {
    // Keep what is known. With nothing known yet, offer "Sign in".
    if (store.get() === undefined) store.set(null)
    return store.get() ?? null
  }
}

export async function endSession() {
  await apiClient.post('/auth/sign-out', {})
  store.set(null)
}

export const forgetSession = () => store.set(null)
