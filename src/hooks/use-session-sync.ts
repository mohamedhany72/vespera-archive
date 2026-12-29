import { useEffect } from 'react'

import { refreshSession } from '#/lib/session'

/** Also asks again on return, in case another tab signed in or out. */
export function useSessionSync() {
  useEffect(() => {
    void refreshSession()
    const onReturn = () => {
      if (document.visibilityState === 'visible') void refreshSession()
    }
    document.addEventListener('visibilitychange', onReturn)
    return () => document.removeEventListener('visibilitychange', onReturn)
  }, [])
}
