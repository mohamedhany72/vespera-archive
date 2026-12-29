import { createFileRoute, notFound } from '@tanstack/react-router'
import { Ruler } from 'lucide-react'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Callouts, FabricFacts } from '#/components/garment/fabric'
import { SizeTable } from '#/components/garment/size-table'
import { WaitlistPanel } from '#/components/garment/waitlist-panel'
import { Page } from '#/components/layout/page'
import { Button } from '#/components/ui/button'
import { Photo } from '#/components/ui/photo'
import { SizeOptions } from '#/components/ui/size-options'
import { Swatches } from '#/components/ui/swatches'
import { useSiteLocale } from '#/hooks/use-locale'
import { useMediaQuery } from '#/hooks/use-media-query'
import { addToBag } from '#/lib/bag'
import type { Dye, Size } from '#/lib/commerce'
import { SIZES } from '#/lib/commerce'
import type { GarmentDetail } from '#/lib/functions/catalog'
import { getGarment } from '#/lib/functions/catalog'
import { pageHead, publicPage } from '#/lib/head'
import { formatPrice, toLocale } from '#/lib/locale'
import { openOverlay } from '#/lib/overlays'
import { cn } from '#/lib/utils'
import { garmentSearchSchema } from '#/lib/validators/catalog'

export const Route = createFileRoute('/{-$locale}/garment/$slug')({
  validateSearch: garmentSearchSchema,
  loader: async ({ params }) => {
    const garment = await getGarment({
      data: { slug: params.slug, locale: toLocale(params.locale) },
    })
    if (!garment) throw notFound()
    return garment
  },
  head: ({ params, loaderData }) =>
    loaderData ? pageHead(loaderData.name, params, loaderData.description) : {},
  headers: publicPage,
  component: GarmentPage,
})

function GarmentPage() {
  const garment = Route.useLoaderData()
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const color =
    search.color && garment.colors.includes(search.color)
      ? search.color
      : garment.colors[0]

  const pick = (next: { color?: Dye; size?: Size }) =>
    void navigate({
      search: { color: search.color, size: search.size, ...next },
      replace: true,
      resetScroll: false,
    })

  return (
    <Page>
      <div className="lg:mx-auto lg:flex lg:max-w-360">
        <Gallery garment={garment} />
        <BuyColumn
          garment={garment}
          color={color}
          size={search.size}
          onPick={pick}
        />
      </div>
      <Details garment={garment} size={search.size} onPick={pick} />
    </Page>
  )
}

function Gallery({ garment }: { garment: GarmentDetail }) {
  const text = useIntlayer('garment')
  const both = garment.photoFlat && garment.photoWorn
  const scrolls = useMediaQuery('(max-width: 63.99rem)') && Boolean(both)
  const shots = [
    garment.photoFlat && {
      photo: garment.photoFlat,
      caption: text.laidFlat,
      alt: String(text.laidFlatAlt({ name: garment.name })),
      flat: true,
    },
    garment.photoWorn && {
      photo: garment.photoWorn,
      caption: text.worn,
      alt: String(text.wornAlt({ name: garment.name })),
      flat: false,
    },
  ].filter((shot) => shot !== null)
  return (
    <div
      role="group"
      aria-label={garment.name}
      tabIndex={scrolls ? 0 : undefined}
      className={cn(
        'scrollbar-none flex snap-x snap-mandatory scroll-px-gutter gap-3 overflow-x-auto px-gutter pt-5 lg:gap-0 lg:overflow-visible lg:p-0',
        both ? 'lg:w-2/3' : 'lg:w-1/2',
      )}
    >
      {shots.map((shot) => (
        <figure
          key={shot.photo}
          className={cn(
            'shrink-0 snap-start lg:w-auto lg:flex-1',
            // Small screens lead with the photo on the model.
            both ? 'w-75' : 'w-full',
            shot.flat && 'max-lg:order-2',
          )}
        >
          <Photo
            name={shot.photo}
            alt={shot.alt}
            sizes={
              both
                ? '(min-width: 64rem) 34vw, 300px'
                : '(min-width: 64rem) 50vw, 100vw'
            }
            priority
            className="aspect-3/4"
          />
          <figcaption className="pt-2 text-caption text-muted-foreground lg:px-4">
            {shot.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

function BuyColumn({
  garment,
  color,
  size,
  onPick,
}: {
  garment: GarmentDetail
  color: Dye
  size: Size | undefined
  onPick: (next: { color?: Dye; size?: Size }) => void
}) {
  const text = useIntlayer('garment')
  const common = useIntlayer('common')
  const locale = useSiteLocale()
  const [asked, setAsked] = useState(false)

  const inColor = garment.variants.filter((item) => item.color === color)
  const variant = inColor.find((item) => item.size === size)
  const soldOut = SIZES.filter(
    (option) =>
      !inColor.some((item) => item.size === option && item.available > 0),
  )
  const gone = variant !== undefined && variant.available === 0
  const names = {
    charcoal: common.dyes.charcoal.value,
    olive: common.dyes.olive.value,
    oxblood: common.dyes.oxblood.value,
    bone: common.dyes.bone.value,
    ash: common.dyes.ash.value,
  }

  const add = () => {
    if (!variant) {
      setAsked(true)
      return
    }
    addToBag({
      ...variant,
      slug: garment.slug,
      name: garment.name,
      photo: garment.photoFlat ?? garment.photo,
      priceCents: garment.priceCents,
    })
    openOverlay('bag')
  }

  return (
    <div className="px-gutter pt-8 lg:flex-1 lg:pt-10">
      <div className="lg:max-w-96">
        <h1 className="font-display text-display-md">{garment.name}</h1>
        <p className="pt-2 text-title font-medium tabular-nums">
          {formatPrice(garment.priceCents, locale)}
        </p>
        <p className="pt-6 text-body text-muted-foreground">
          {garment.description}
        </p>
        <p className="pt-6 text-label font-medium">
          {text.colourIs({
            colour: locale === 'en' ? names[color].toLowerCase() : names[color],
          })}
        </p>
        <Swatches
          options={garment.colors}
          value={color}
          onSelect={(next) => onPick({ color: next })}
          names={names}
          label={common.colour.value}
        />
        <div className="flex h-11 items-center justify-between pt-3">
          <p className="text-label font-medium">
            {size
              ? gone
                ? text.sizeIsGone({ size })
                : text.sizeIs({ size })
              : common.size}
          </p>
          <a
            href="#size-guide"
            className="flex h-11 items-center gap-2 text-label underline-offset-4 hover:underline"
          >
            <Ruler className="size-4" strokeWidth={1.5} aria-hidden />
            {common.sizeGuide}
          </a>
        </div>
        <SizeOptions
          className="pt-2"
          value={size}
          soldOut={soldOut}
          allowSoldOut
          onSelect={(next) => {
            setAsked(false)
            onPick({ size: next })
          }}
          label={common.size.value}
          soldOutLabel={common.soldOut.value}
        />
        <div className="pt-5">
          {gone ? (
            <WaitlistPanel key={variant.id} variant={variant} />
          ) : (
            <>
              <Button variant="brand" className="w-full" onClick={add}>
                {text.addToBag}
              </Button>
              <p
                role={asked && !size ? 'alert' : undefined}
                className={cn(
                  'min-h-11 pt-3 text-caption',
                  asked && !size ? 'text-destructive' : 'text-muted-foreground',
                )}
              >
                {asked && !size ? text.chooseSize : text.promise}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

function Details({
  garment,
  size,
  onPick,
}: {
  garment: GarmentDetail
  size: Size | undefined
  onPick: (next: { size: Size }) => void
}) {
  const text = useIntlayer('garment')
  const { sizeGuide } = useIntlayer('common')
  const [unit, setUnit] = useState<'cm' | 'in'>('cm')
  return (
    <div className="shell grid gap-16 py-16 lg:grid-cols-[840fr_456fr] lg:gap-12 lg:py-24">
      <section id="size-guide" className="min-w-0 scroll-mt-24">
        <div className="flex items-center justify-between pb-3">
          <h2 id="size-guide-title" className="font-display text-display-md">
            {sizeGuide}
          </h2>
          <div role="group" aria-label={text.unit.value} className="flex gap-1">
            {(['cm', 'in'] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={unit === option}
                onClick={() => setUnit(option)}
                className="group flex size-11 items-center justify-center text-label text-muted-foreground aria-pressed:font-medium aria-pressed:text-foreground"
              >
                <span className="border-b-2 border-transparent py-1 group-aria-pressed:border-foreground">
                  {option === 'cm' ? text.cm : text.inch}
                </span>
              </button>
            ))}
          </div>
        </div>
        <SizeTable
          guide={garment.sizeGuide}
          rows={garment.sizeRows}
          unit={unit}
          selected={size}
          onSelect={(next) => onPick({ size: next })}
          labelledBy="size-guide-title"
        />
        <p className="pt-4 text-caption text-muted-foreground">
          {text.pickARow}
        </p>
      </section>
      <section aria-labelledby="fabric-title">
        <h2 id="fabric-title" className="pb-5 font-display text-display-md">
          {garment.material}
        </h2>
        <Callouts
          gsm={garment.weightGsm}
          weightLevel={garment.weightLevel}
          drape={garment.drape}
          drapeLevel={garment.drapeLevel}
        />
        <FabricFacts madeOf={garment.madeOf} care={garment.care} />
      </section>
    </div>
  )
}
