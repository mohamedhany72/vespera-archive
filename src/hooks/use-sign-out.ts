import { useRouter } from '@tanstack/react-router'

import { endSession, refreshSession } from '#/lib/session'

/** Signs out and stays on the page, unless the page needs an account. */
export function useSignOut() {
  const router = useRouter()
  return async () => {
    try {
      await endSession()
    } catch {
      await refreshSession()
      return
    }
    router.clearCache()
    await router.invalidate()
  }
}
