import { Drawer as BaseDrawer } from '@base-ui/react/drawer'
import { X } from 'lucide-react'
import type { ReactNode } from 'react'

import { useMediaQuery } from '#/hooks/use-media-query'
import { cn } from '#/lib/utils'
import { usePausedScroll } from '#/motion/smooth-scroll'

import { Button } from './button'

/**
 * A panel from the end edge on large screens and a sheet from the bottom on
 * small ones. Swiping it away and catching it mid-flight come from Base UI.
 */
function Drawer({
  open,
  onOpenChange,
  title,
  closeLabel,
  dir,
  sheetClassName,
  footer,
  children,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  closeLabel: string
  dir: 'ltr' | 'rtl'
  /** Height of the bottom sheet. */
  sheetClassName: string
  footer?: ReactNode
  children: ReactNode
}) {
  const wide = useMediaQuery('(min-width: 64rem)')
  usePausedScroll(open)
  return (
    <BaseDrawer.Root
      open={open}
      onOpenChange={onOpenChange}
      swipeDirection={wide ? (dir === 'rtl' ? 'left' : 'right') : 'down'}
    >
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className="drawer-backdrop" />
        <BaseDrawer.Viewport
          dir={dir}
          className={cn(
            'fixed inset-0 z-50 flex',
            wide ? 'justify-end' : 'items-end',
          )}
        >
          <BaseDrawer.Popup
            data-side={wide ? 'inline-end' : 'bottom'}
            className={cn(
              'drawer-popup flex flex-col bg-card text-foreground outline-none',
              wide ? 'h-full w-120' : cn('w-full', sheetClassName),
            )}
          >
            {!wide && (
              <span
                aria-hidden
                className="mx-auto mt-2.5 h-1 w-9 shrink-0 bg-border"
              />
            )}
            <div className="flex h-16 shrink-0 items-center justify-between border-b ps-5 pe-2 lg:h-18 lg:ps-8 lg:pe-5">
              <BaseDrawer.Title className="font-display text-display-sm">
                {title}
              </BaseDrawer.Title>
              <BaseDrawer.Close
                data-base-ui-swipe-ignore
                render={<Button variant="ghost" size="icon" />}
                aria-label={closeLabel}
              >
                <X aria-hidden />
              </BaseDrawer.Close>
            </div>
            <BaseDrawer.Content className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              {children}
            </BaseDrawer.Content>
            {footer && (
              <div className="shrink-0 border-t pb-[env(safe-area-inset-bottom)]">
                {footer}
              </div>
            )}
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  )
}

export { Drawer }
