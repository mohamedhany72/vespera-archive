import { Dialog } from '@base-ui/react/dialog'
import { Link } from '@tanstack/react-router'
import { ChevronRight, Search, X } from 'lucide-react'
import { useIntlayer } from 'react-intlayer'

import { useSiteLocale } from '#/hooks/use-locale'
import { useSignOut } from '#/hooks/use-sign-out'
import { CATEGORIES } from '#/lib/commerce'
import { dirOf } from '#/lib/locale'
import { closeOverlay } from '#/lib/overlays'
import { useSession } from '#/lib/session'
import { toggleTheme } from '#/lib/theme'
import { usePausedScroll } from '#/motion/smooth-scroll'

import { BagButton, LanguageLink, ThemeIcon, Wordmark } from './header'

export default function MenuDialog({ open }: { open: boolean }) {
  const text = useIntlayer('common')
  const dir = dirOf(useSiteLocale())
  const user = useSession()
  const signOut = useSignOut()
  usePausedScroll(open)
  const help = 'flex h-12 items-center text-body'
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && closeOverlay()}>
      <Dialog.Portal>
        <Dialog.Popup
          dir={dir}
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background transition-opacity duration-250 outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 lg:hidden"
        >
          <Dialog.Title className="sr-only">{text.menu}</Dialog.Title>
          <div className="relative flex h-14 shrink-0 items-center justify-between border-b px-gutter">
            <Dialog.Close
              aria-label={text.close.value}
              className="-ms-2.5 flex h-11 w-10 items-center justify-center"
            >
              <X className="size-5" strokeWidth={1.5} aria-hidden />
            </Dialog.Close>
            <span onClick={closeOverlay}>
              <Wordmark className="absolute top-1/2 left-1/2 -translate-1/2" />
            </span>
            <div className="flex">
              <Link
                to="/{-$locale}/search"
                onClick={closeOverlay}
                aria-label={text.search.value}
                className="flex h-11 w-10 items-center justify-center"
              >
                <Search className="size-5" strokeWidth={1.5} aria-hidden />
              </Link>
              <BagButton />
            </div>
          </div>
          <nav aria-label={text.nav.value} className="flex-1 px-gutter pt-3">
            {CATEGORIES.map((category) => (
              <Link
                key={category}
                to="/{-$locale}/collection"
                search={{ category }}
                onClick={closeOverlay}
                className="flex items-center justify-between border-b py-3 font-display text-display-md"
              >
                {text.categories[category]}
                <ChevronRight
                  className="size-5 rtl:-scale-x-100"
                  strokeWidth={1.5}
                  aria-hidden
                />
              </Link>
            ))}
            <div className="border-b py-3">
              {user ? (
                <>
                  <p className="truncate pt-3 pb-1 text-label text-muted-foreground">
                    <bdi>{user.email}</bdi>
                  </p>
                  <Link
                    to="/{-$locale}/account"
                    onClick={closeOverlay}
                    className={help}
                  >
                    {text.account.orders}
                  </Link>
                  <Link
                    to="/{-$locale}/account/details"
                    onClick={closeOverlay}
                    className={help}
                  >
                    {text.account.details}
                  </Link>
                  <button
                    type="button"
                    className={help}
                    onClick={() => {
                      closeOverlay()
                      void signOut()
                    }}
                  >
                    {text.account.signOut}
                  </button>
                </>
              ) : (
                <Link
                  to="/{-$locale}/sign-in"
                  onClick={closeOverlay}
                  className={help}
                >
                  {text.account.signIn}
                </Link>
              )}
            </div>
            <div className="py-3">
              <Link
                to="/{-$locale}/find-order"
                onClick={closeOverlay}
                className={help}
              >
                {text.findAnOrder}
              </Link>
              <Link
                to="/{-$locale}/delivery-and-returns"
                onClick={closeOverlay}
                className={help}
              >
                {text.deliveryAndReturns}
              </Link>
              <Link
                to="/{-$locale}/size-guide"
                onClick={closeOverlay}
                className={help}
              >
                {text.sizeGuide}
              </Link>
            </div>
          </nav>
          <div className="flex h-21 shrink-0 items-center justify-between border-t px-gutter">
            <LanguageLink className="flex h-11 items-center text-body" />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={text.themeSwitch.value}
              className="flex h-11 items-center gap-2 text-body"
            >
              <ThemeIcon />
              {text.theme}
            </button>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
