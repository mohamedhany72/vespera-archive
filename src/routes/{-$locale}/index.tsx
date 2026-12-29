import { createFileRoute } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'

import { Hero } from '#/components/home/hero'
import { Runway } from '#/components/home/runway'
import {
  CollectionPreview,
  GarmentStory,
  OrderLookup,
} from '#/components/home/sections'
import { Page } from '#/components/layout/page'
import { getLookbookCatalog } from '#/lib/functions/catalog'
import { pageHead, publicPage } from '#/lib/head'
import { toLocale } from '#/lib/locale'
import { useHomeMotion } from '#/motion/use-home-motion'

export const Route = createFileRoute('/{-$locale}/')({
  // Not awaited: the hero is sent at once and the cards stream in after it, so
  // a sleeping database never delays the first paint. If it fails, the page
  // still offers the link to the collection.
  loader: ({ params }) => ({
    garments: getLookbookCatalog({
      data: { locale: toLocale(params.locale), featured: true },
    }).then(
      ({ items }) => items,
      () => [],
    ),
  }),
  head: ({ params }) =>
    pageHead(getIntlayer('home', toLocale(params.locale)).title, params),
  headers: publicPage,
  component: Home,
})

function Home() {
  const scope = useHomeMotion()
  const { garments } = Route.useLoaderData()
  return (
    <Page overlay>
      <div ref={scope}>
        <Hero />
        <Runway />
      </div>
      <CollectionPreview garments={garments} />
      <GarmentStory />
      <OrderLookup />
    </Page>
  )
}
