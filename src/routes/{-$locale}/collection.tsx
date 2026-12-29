import { createFileRoute } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useIntlayer } from 'react-intlayer'

import { FilterBar, FilterSheet } from '#/components/garment/filters'
import { GarmentGrid } from '#/components/garment/garment-card'
import { Page } from '#/components/layout/page'
import { Button } from '#/components/ui/button'
import { getLookbookCatalog } from '#/lib/functions/catalog'
import { pageHead, publicPage } from '#/lib/head'
import { toLocale } from '#/lib/locale'
import { cn } from '#/lib/utils'
import type { CollectionSearch } from '#/lib/validators/catalog'
import { collectionSearchSchema } from '#/lib/validators/catalog'

export const Route = createFileRoute('/{-$locale}/collection')({
  validateSearch: collectionSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ params, deps }) =>
    getLookbookCatalog({ data: { ...deps, locale: toLocale(params.locale) } }),
  head: ({ params, match }) => {
    const locale = toLocale(params.locale)
    const { category } = match.search
    return pageHead(
      category
        ? getIntlayer('common', locale).categories[category]
        : getIntlayer('catalog', locale).title,
      params,
    )
  },
  headers: publicPage,
  component: Collection,
})

function Collection() {
  const text = useIntlayer('catalog')
  const { categories, pieces } = useIntlayer('common')
  const { items, soldOutSizes } = Route.useLoaderData()
  const search = Route.useSearch()
  const navigate = Route.useNavigate()

  const change = (next: CollectionSearch) =>
    void navigate({ search: next, replace: true, resetScroll: false })
  // The category is where you are, not a filter you set, so it stays.
  const clear = () => change({ category: search.category, sort: search.sort })
  const filtered = Boolean(search.color || search.size)
  const count = items.length

  return (
    <Page>
      <div className="shell pt-10 pb-section lg:pt-16">
        <h1 className="pb-5 font-display text-display-md lg:pb-6 lg:text-display-lg">
          {search.category ? categories[search.category] : text.title}
        </h1>
        <FilterBar
          search={search}
          soldOutSizes={soldOutSizes}
          onChange={change}
        />
        <FilterSheet
          search={search}
          soldOutSizes={soldOutSizes}
          onChange={change}
          onClear={() => change({ sort: search.sort })}
          count={count}
        />
        <div className="flex h-11 items-center justify-between lg:my-6">
          <p role="status" className="text-label text-muted-foreground">
            {search.size
              ? text.piecesInSize({ count, size: search.size })
              : pieces({ count })}
          </p>
          <Button
            variant="link"
            size="target"
            onClick={clear}
            className={cn(!filtered && 'invisible')}
          >
            {text.clearFilters}
          </Button>
        </div>
        {count > 0 ? (
          <GarmentGrid
            heading="h2"
            garments={items}
            priority
            className="max-lg:pt-3"
          />
        ) : (
          <p className="max-w-110 py-16 text-body text-muted-foreground">
            {text.empty}
          </p>
        )}
      </div>
    </Page>
  )
}
