import { Link } from '@tanstack/react-router'

import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Photo } from '#/components/ui/photo'
import { useSiteLocale } from '#/hooks/use-locale'
import type { GarmentCard as Card } from '#/lib/functions/catalog'
import { formatPrice } from '#/lib/locale'
import { cn } from '#/lib/utils'

import { QuickSize } from './quick-size'

/**
 * Both photos fill the same fixed box, so the crossfade never moves anything.
 * The second one is only fetched once a pointer or the focus arrives.
 */
export function GarmentCard({
  garment,
  feature = false,
  priority = false,
  heading: Heading = 'h3',
}: {
  garment: Card
  feature?: boolean
  heading?: 'h2' | 'h3'
  priority?: boolean
}) {
  const locale = useSiteLocale()
  const { laidFlatAlt } = useIntlayer('garment')
  const [wanted, setWanted] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const wide = feature && garment.photoFeature !== null
  const alternate = garment.photoAlternate
  return (
    <article
      className={cn('group relative min-w-0', wide && 'col-span-2')}
      onPointerEnter={() => setWanted(true)}
      onFocus={() => setWanted(true)}
    >
      <div className="relative">
        <Link
          to="/{-$locale}/garment/$slug"
          params={{ slug: garment.slug }}
          className="block"
          tabIndex={-1}
          aria-hidden
        >
          {wide && garment.photoFeature ? (
            <>
              <Photo
                name={garment.photoFeature}
                alt=""
                sizes="50vw"
                priority={priority}
                className="hidden aspect-[660/424] lg:block"
              />
              <Photo
                name="hero-portrait"
                alt=""
                sizes="100vw"
                priority={priority}
                className="aspect-[350/424] lg:hidden"
              />
            </>
          ) : (
            <Photo
              name={garment.photo}
              alt=""
              sizes="(min-width: 64rem) 25vw, 50vw"
              priority={priority}
              className="aspect-3/4"
            />
          )}
          {alternate && wanted && (
            <Photo
              name={alternate}
              alt={String(laidFlatAlt({ name: garment.name }))}
              sizes={wide ? '50vw' : '(min-width: 64rem) 25vw, 50vw'}
              onLoad={() => setLoaded(true)}
              className={cn(
                'absolute inset-0 opacity-0 transition-opacity duration-500 ease-out',
                loaded &&
                  'group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:opacity-100',
              )}
            />
          )}
        </Link>
        <QuickSize garment={garment} />
      </div>
      <div className="pt-3">
        <Heading className="text-title font-medium">
          <Link
            to="/{-$locale}/garment/$slug"
            params={{ slug: garment.slug }}
            className="after:absolute after:inset-0"
          >
            {garment.name}
          </Link>
        </Heading>
        <p className="pt-0.5 text-label text-muted-foreground">
          {garment.fabric}
        </p>
        <p className="pt-0.5 text-label font-medium tabular-nums">
          {formatPrice(garment.priceCents, locale)}
        </p>
      </div>
    </article>
  )
}

export function GarmentGrid({
  garments,
  className,
  priority = false,
  heading,
}: {
  garments: Array<Card>
  className?: string
  priority?: boolean
  /** `h2` where the grid sits directly under the page title. */
  heading?: 'h2' | 'h3'
}) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-x-grid gap-y-8 lg:grid-cols-4 lg:gap-y-12',
        className,
      )}
    >
      {garments.map((garment, index) => (
        <GarmentCard
          key={garment.slug}
          garment={garment}
          feature={index === 0}
          heading={heading}
          priority={priority && index === 0}
        />
      ))}
    </div>
  )
}
