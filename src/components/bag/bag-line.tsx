import { Link } from '@tanstack/react-router'
import { Minus, Plus, X } from 'lucide-react'
import { useIntlayer } from 'react-intlayer'

import { Photo } from '#/components/ui/photo'
import { useSiteLocale } from '#/hooks/use-locale'
import type { BagItem } from '#/lib/bag'
import { removeFromBag, setBagQty } from '#/lib/bag'
import { MAX_QTY } from '#/lib/commerce'
import { formatPrice } from '#/lib/locale'
import { cn } from '#/lib/utils'

export function BagLine({
  item,
  onNavigate,
  compact = false,
}: {
  item: BagItem
  onNavigate?: () => void
  /** A smaller photo on phones, for use inside a padded card. */
  compact?: boolean
}) {
  const text = useIntlayer('bag')
  const { dyes, colourAndSize } = useIntlayer('common')
  const locale = useSiteLocale()
  const step =
    'flex size-11 items-center justify-center transition-colors enabled:hover:bg-muted disabled:text-muted-foreground disabled:opacity-45'
  return (
    <li className="flex gap-4">
      <Link
        to="/{-$locale}/garment/$slug"
        params={{ slug: item.slug }}
        search={{ color: item.color, size: item.size }}
        onClick={onNavigate}
        className="shrink-0"
      >
        <Photo
          name={item.photo}
          alt=""
          sizes="96px"
          className={cn('w-24 aspect-3/4', compact && 'max-lg:w-18')}
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-title font-medium">{item.name}</p>
            <p className="text-label text-muted-foreground">
              {colourAndSize({
                colour: dyes[item.color].value,
                size: item.size,
              })}
            </p>
          </div>
          <button
            type="button"
            data-base-ui-swipe-ignore
            onClick={() => removeFromBag(item.id)}
            aria-label={String(text.remove({ name: item.name }))}
            className="-me-3 -mt-2 flex size-11 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="size-5" strokeWidth={1.5} aria-hidden />
          </button>
        </div>
        {item.qty > item.available && (
          <p role="status" className="pt-1 text-caption text-destructive">
            {item.available === 0
              ? text.soldOut
              : text.onlyLeft({ count: item.available })}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <div
            role="group"
            aria-label={text.quantity.value}
            data-base-ui-swipe-ignore
            className="flex border border-input"
          >
            <button
              type="button"
              aria-label={text.less.value}
              disabled={item.qty <= 1}
              onClick={() => setBagQty(item.id, item.qty - 1)}
              className={step}
            >
              <Minus className="size-4" aria-hidden />
            </button>
            <span
              aria-live="polite"
              className="flex w-8 items-center justify-center text-label tabular-nums"
            >
              {item.qty}
            </span>
            <button
              type="button"
              aria-label={text.more.value}
              disabled={item.qty >= Math.min(item.available, MAX_QTY)}
              onClick={() => setBagQty(item.id, item.qty + 1)}
              className={step}
            >
              <Plus className="size-4" aria-hidden />
            </button>
          </div>
          <p className="text-label font-medium tabular-nums">
            {formatPrice(item.priceCents * item.qty, locale)}
          </p>
        </div>
      </div>
    </li>
  )
}
