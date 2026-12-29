import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'

import { Button, buttonVariants } from '#/components/ui/button'
import { Drawer } from '#/components/ui/drawer'
import { useSiteLocale } from '#/hooks/use-locale'
import { refreshBag, useBag, useFreshBag } from '#/lib/bag'
import { dirOf, formatPrice } from '#/lib/locale'
import { closeOverlay } from '#/lib/overlays'
import { cn } from '#/lib/utils'

import { BagLine } from './bag-line'

export default function BagDrawer({ open }: { open: boolean }) {
  const text = useIntlayer('bag')
  const { subtotal, close, tryAgain } = useIntlayer('common')
  const locale = useSiteLocale()
  const bag = useBag()
  useFreshBag(locale, open)

  const empty = bag.count === 0
  return (
    <Drawer
      open={open}
      onOpenChange={(next) => !next && closeOverlay()}
      title={text.title.value}
      closeLabel={close.value}
      dir={dirOf(locale)}
      sheetClassName="h-[min(88svh,46.25rem)]"
      footer={
        empty ? undefined : (
          <div className="px-5 py-5 lg:px-8 lg:py-8">
            <div className="flex justify-between text-title font-medium">
              <span>{subtotal}</span>
              <span className="tabular-nums">
                {formatPrice(bag.subtotalCents, locale)}
              </span>
            </div>
            <p className="pt-2 pb-4 text-caption text-muted-foreground">
              {text.deliveryNote}
            </p>
            <Link
              to="/{-$locale}/checkout"
              onClick={closeOverlay}
              data-base-ui-swipe-ignore
              className={cn(buttonVariants({ variant: 'brand' }), 'w-full')}
            >
              {text.checkOut}
            </Link>
            <Button
              variant="ghost"
              className="mt-2 w-full"
              onClick={closeOverlay}
              data-base-ui-swipe-ignore
            >
              {text.keepShopping}
            </Button>
          </div>
        )
      }
    >
      {empty ? (
        <div className="flex h-full flex-col items-start justify-center gap-2 px-5 pb-16 lg:px-8">
          <p className="font-display text-display-sm">{text.emptyTitle}</p>
          <p className="max-w-80 text-body text-muted-foreground">
            {text.emptyText}
          </p>
          <Link
            to="/{-$locale}/collection"
            onClick={closeOverlay}
            className={cn(buttonVariants(), 'mt-4')}
          >
            {text.keepShopping}
          </Link>
        </div>
      ) : bag.failed && !bag.complete ? (
        <div className="px-5 py-6 lg:px-8">
          <p className="pb-4 text-body">{text.failed}</p>
          <Button variant="outline" onClick={() => void refreshBag(locale)}>
            {tryAgain}
          </Button>
        </div>
      ) : (
        <ul className="grid gap-6 px-5 py-6 lg:px-8">
          {bag.items.map((item) => (
            <BagLine key={item.id} item={item} onNavigate={closeOverlay} />
          ))}
        </ul>
      )}
    </Drawer>
  )
}
