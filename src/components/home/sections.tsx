import { Await, Link } from '@tanstack/react-router'
import { Suspense } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Callouts, FabricFacts } from '#/components/garment/fabric'
import { GarmentGrid } from '#/components/garment/garment-card'
import { buttonVariants } from '#/components/ui/button'
import { Photo } from '#/components/ui/photo'
import type { GarmentCard } from '#/lib/functions/catalog'
import { cn } from '#/lib/utils'

/** Holds the space of the seven cards while the database answers. */
function GridPlaceholder() {
  return (
    <div
      aria-hidden
      className="grid grid-cols-2 gap-x-grid gap-y-8 lg:grid-cols-4 lg:gap-y-12"
    >
      {Array.from({ length: 7 }, (_, index) => (
        <div key={index} className={index === 0 ? 'col-span-2' : undefined}>
          <div
            className={cn(
              'bg-muted',
              index === 0
                ? 'aspect-[350/424] lg:aspect-[660/424]'
                : 'aspect-3/4',
            )}
          />
          <div className="h-[calc(1rem+var(--title-lh)+2*var(--label-lh))]" />
        </div>
      ))}
    </div>
  )
}

export function CollectionPreview({
  garments,
}: {
  garments: Promise<Array<GarmentCard>>
}) {
  const text = useIntlayer('home')
  return (
    <section aria-labelledby="collection-title" className="shell pb-section">
      <h2
        id="collection-title"
        className="pb-8 font-display text-display-md lg:pb-10 lg:text-display-lg"
      >
        {text.collectionTitle}
      </h2>
      <Suspense fallback={<GridPlaceholder />}>
        <Await promise={garments}>
          {(items) =>
            items.length > 0 ? <GarmentGrid garments={items} /> : null
          }
        </Await>
      </Suspense>
      <Link
        to="/{-$locale}/collection"
        className={cn(
          buttonVariants({ variant: 'outline' }),
          'mt-8 max-lg:w-full lg:mt-10',
        )}
      >
        {text.shopTheCollection}
      </Link>
    </section>
  )
}

export function GarmentStory() {
  const text = useIntlayer('home')
  return (
    <section aria-labelledby="story-title" className="bg-card py-section">
      <div className="shell grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-24">
        <Photo
          name="worn"
          alt={text.storyAlt.value}
          sizes="(min-width: 64rem) 45vw, 100vw"
          className="aspect-[350/440] lg:aspect-[624/760]"
        />
        <div>
          <h2
            id="story-title"
            className="font-display text-display-md lg:text-display-lg"
          >
            {text.looks.compline.name}
          </h2>
          <p className="max-w-120 pt-4 pb-8 text-body text-muted-foreground lg:text-title">
            {text.storyText}
          </p>
          <div className="max-w-120">
            <Callouts
              gsm={620}
              weightLevel={5}
              drape={text.looks.compline.drape}
              drapeLevel={4}
            />
            <FabricFacts madeOf={text.storyMadeOf} care={text.storyCare} />
          </div>
          <Link
            to="/{-$locale}/garment/$slug"
            params={{ slug: 'compline-coat' }}
            className={cn(buttonVariants(), 'mt-8 max-lg:w-full')}
          >
            {text.seeTheCoat}
          </Link>
        </div>
      </div>
    </section>
  )
}

export function OrderLookup() {
  const text = useIntlayer('home')
  const { findAnOrder } = useIntlayer('common')
  return (
    <section
      aria-labelledby="lookup-title"
      className="shell flex flex-col gap-6 py-section lg:flex-row lg:items-end lg:justify-between"
    >
      <div>
        <h2 id="lookup-title" className="font-display text-display-md">
          {findAnOrder}
        </h2>
        <p className="max-w-140 pt-2 text-body text-muted-foreground">
          {text.lookupText}
        </p>
      </div>
      <Link
        to="/{-$locale}/find-order"
        className={buttonVariants({ variant: 'outline' })}
      >
        {text.findOrder}
      </Link>
    </section>
  )
}
