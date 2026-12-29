import { Suspense, lazy } from 'react'

import { useIdle } from '#/hooks/use-idle'
import { useOverlay } from '#/lib/overlays'

const BagDrawer = lazy(() => import('#/components/bag/bag-drawer'))
const MenuDialog = lazy(() => import('./menu'))

/** Fetched once the page is idle, or at the first tap if that comes sooner. */
export function Overlays() {
  const overlay = useOverlay()
  const ready = useIdle(overlay !== null)
  if (!ready) return null
  return (
    <Suspense>
      <BagDrawer open={overlay === 'bag'} />
      <MenuDialog open={overlay === 'menu'} />
    </Suspense>
  )
}
