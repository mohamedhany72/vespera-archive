import { Popover } from '@base-ui/react/popover'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { SizeOptions } from '#/components/ui/size-options'
import { useSiteLocale } from '#/hooks/use-locale'
import { apiClient } from '#/lib/api-client'
import { addToBag } from '#/lib/bag'
import type { Size } from '#/lib/commerce'
import { SIZES } from '#/lib/commerce'
import type { GarmentCard, VariantStock } from '#/lib/functions/catalog'
import { dirOf } from '#/lib/locale'
import { openOverlay } from '#/lib/overlays'

/** Adds the photographed colour to the bag without leaving the grid. */
export function QuickSize({ garment }: { garment: GarmentCard }) {
  const text = useIntlayer('catalog')
  const { size: sizeLabel, soldOut } = useIntlayer('common')
  const dir = dirOf(useSiteLocale())
  const [open, setOpen] = useState(false)
  const [stock, setStock] = useState<Array<VariantStock> | null>(null)
  const [failed, setFailed] = useState(false)

  const load = async () => {
    setFailed(false)
    try {
      const { data } = await apiClient.get<Array<VariantStock>>(
        `/garments/${garment.slug}/stock`,
      )
      setStock(data)
    } catch {
      setFailed(true)
    }
  }

  const add = (size: Size) => {
    const variant = stock?.find((item) => item.size === size)
    if (!variant) return
    addToBag({
      ...variant,
      slug: garment.slug,
      name: garment.name,
      photo: garment.photoAlternate ?? garment.photo,
      priceCents: garment.priceCents,
    })
    setOpen(false)
    openOverlay('bag')
  }

  const gone = stock
    ? SIZES.filter(
        (size) =>
          !stock.some((item) => item.size === size && item.available > 0),
      )
    : SIZES

  return (
    <Popover.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) void load()
      }}
    >
      <Popover.Trigger
        aria-label={String(text.quickAdd({ name: garment.name }))}
        className="absolute end-2 bottom-2 z-10 flex size-11 items-center justify-center bg-card text-foreground transition-[opacity,background-color,color] hover:bg-primary hover:text-primary-foreground focus-visible:opacity-100 data-popup-open:bg-primary data-popup-open:text-primary-foreground data-popup-open:opacity-100 lg:end-3 lg:bottom-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100"
      >
        <Plus className="size-5" strokeWidth={1.5} aria-hidden />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner
          side="top"
          align="end"
          sideOffset={8}
          collisionPadding={12}
          className="z-45"
        >
          <Popover.Popup
            dir={dir}
            className="picker w-[min(21rem,calc(100vw-1.5rem))] border border-input bg-card p-4 outline-none"
          >
            <Popover.Title className="pb-3 text-label font-medium">
              {garment.name}
            </Popover.Title>
            {failed ? (
              <p role="alert" className="flex h-12 items-center text-label">
                {text.quickAddFailed}
              </p>
            ) : (
              <SizeOptions
                value={undefined}
                soldOut={gone}
                onSelect={add}
                label={sizeLabel.value}
                soldOutLabel={soldOut.value}
                className={stock ? undefined : 'opacity-45'}
              />
            )}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
