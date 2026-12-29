import { createFileRoute } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useEffect, useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { GarmentGrid } from '#/components/garment/garment-card'
import { Page } from '#/components/layout/page'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { getLookbookCatalog } from '#/lib/functions/catalog'
import { pageHead } from '#/lib/head'
import { toLocale } from '#/lib/locale'
import { searchPageSchema } from '#/lib/validators/catalog'

export const Route = createFileRoute('/{-$locale}/search')({
  validateSearch: searchPageSchema,
  loaderDeps: ({ search }) => ({ query: search.q?.trim() }),
  loader: async ({ params, deps }) => {
    if (!deps.query) return null
    const { items } = await getLookbookCatalog({
      data: { locale: toLocale(params.locale), query: deps.query },
    })
    return items
  },
  head: ({ params }) =>
    pageHead(getIntlayer('common', toLocale(params.locale)).search, params),
  component: Search,
})

function Search() {
  const text = useIntlayer('catalog')
  const { search: label } = useIntlayer('common')
  const items = Route.useLoaderData()
  const { q = '' } = Route.useSearch()
  const navigate = Route.useNavigate()
  const [value, setValue] = useState(q)

  useEffect(() => {
    if (value === q) return
    const id = setTimeout(() => {
      void navigate({
        search: { q: value || undefined },
        replace: true,
        resetScroll: false,
      })
    }, 250)
    return () => clearTimeout(id)
  }, [value, q, navigate])

  return (
    <Page>
      <div className="shell pt-10 pb-section lg:pt-16">
        <h1 className="sr-only">{label}</h1>
        <form
          role="search"
          onSubmit={(event) => event.preventDefault()}
          className="max-w-160"
        >
          <Label htmlFor="search" className="mb-2">
            {label}
          </Label>
          <Input
            id="search"
            type="search"
            autoFocus
            autoComplete="off"
            enterKeyHint="search"
            maxLength={80}
            value={value}
            onValueChange={setValue}
            className="[&::-webkit-search-cancel-button]:hidden"
          />
        </form>
        <p
          role="status"
          className="my-6 min-h-5 text-label text-muted-foreground lg:my-8"
        >
          {items
            ? text.piecesFor({ count: items.length, query: q.trim() })
            : text.emptySearch}
        </p>
        {items && items.length > 0 && (
          <div className="grid grid-cols-1">
            <GarmentGrid
              heading="h2"
              garments={items.map((item) => ({ ...item, photoFeature: null }))}
            />
          </div>
        )}
        {items?.length === 0 && (
          <p className="text-body text-muted-foreground">{text.emptySearch}</p>
        )}
      </div>
    </Page>
  )
}
