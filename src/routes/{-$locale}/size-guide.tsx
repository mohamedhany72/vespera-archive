import { createFileRoute } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useIntlayer } from 'react-intlayer'

import { SizeTable } from '#/components/garment/size-table'
import { Page } from '#/components/layout/page'
import { Photo } from '#/components/ui/photo'
import { getSizeGuides } from '#/lib/functions/catalog'
import { pageHead, publicPage } from '#/lib/head'
import { toLocale } from '#/lib/locale'

export const Route = createFileRoute('/{-$locale}/size-guide')({
  loader: () => getSizeGuides(),
  head: ({ params }) =>
    pageHead(getIntlayer('common', toLocale(params.locale)).sizeGuide, params),
  headers: publicPage,
  component: SizeGuidePage,
})

/** The coat keeps its orientation in Arabic, and so do the lines on it. */
function MeasuredCoat() {
  const text = useIntlayer('help')
  const label = 'absolute w-[14.8%] text-center text-caption font-medium'
  return (
    <div dir="ltr" className="relative text-[#141413]">
      <Photo
        name="flat"
        alt={text.figureAlt.value}
        sizes="(min-width: 64rem) 540px, 100vw"
        priority
        className="aspect-3/4"
      />
      <svg
        aria-hidden
        viewBox="0 0 540 720"
        fill="none"
        strokeWidth="1.5"
        className="absolute inset-0 size-full"
      >
        <g className="stroke-image-foreground">
          <path
            transform="translate(178 115)"
            d="M0 7L188 7M0 0L0 14M188 0L188 14"
          />
          <path
            transform="translate(192 225)"
            d="M0 7L170 7M0 0L0 14M170 0L170 14"
          />
        </g>
        <g className="stroke-image-primary-foreground">
          <path
            transform="translate(45 119)"
            d="M103 3L7 269M96 0L110 6M0 266L14 272"
          />
          <path
            transform="translate(473 62)"
            d="M7 0L7 600M0 0L14 0M0 600L14 600"
          />
        </g>
      </svg>
      <span
        className={`${label} text-image-foreground`}
        style={{ left: '50%', top: '18.6%' }}
      >
        {text.shoulder}
      </span>
      <span
        className={`${label} text-image-foreground`}
        style={{ left: '50%', top: '33.75%' }}
      >
        {text.chest}
      </span>
      <span className={label} style={{ left: '3.3%', top: '26.4%' }}>
        {text.sleeve}
      </span>
      <span className={label} style={{ left: '81.5%', top: '5%' }}>
        {text.length}
      </span>
    </div>
  )
}

function SizeGuidePage() {
  const text = useIntlayer('help')
  const { sizeGuide, categories } = useIntlayer('common')
  const guides = Route.useLoaderData()
  const measures = [
    [text.chest, text.chestHow],
    [text.shoulder, text.shoulderHow],
    [text.sleeve, text.sleeveHow],
    [text.length, text.lengthHow],
  ] as const
  const tables = [
    ['outerwear', categories.outerwear],
    ['knitwear', categories.knitwear],
    ['bottoms', text.trousersAndSkirts],
  ] as const
  return (
    <Page>
      <div className="shell pt-10 pb-section lg:pt-16">
        <h1 className="font-display text-display-md lg:text-display-lg">
          {sizeGuide}
        </h1>
        <p className="max-w-160 pt-4 pb-10 text-body text-muted-foreground lg:pb-12">
          {text.sizeText}
        </p>
        <div className="grid gap-12 lg:grid-cols-[540fr_740fr] lg:gap-16">
          <div>
            <MeasuredCoat />
            <dl className="grid gap-6 pt-6 text-label">
              {measures.map(([name, how], index) => (
                <div key={index}>
                  <dt className="font-medium">{name}</dt>
                  <dd className="text-caption text-muted-foreground">{how}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="grid gap-12">
            {tables.map(([guide, name]) => (
              <section key={guide}>
                <h2
                  id={`guide-${guide}`}
                  className="pb-3 font-display text-display-md"
                >
                  {name}
                </h2>
                <SizeTable
                  guide={guide}
                  rows={guides[guide]}
                  labelledBy={`guide-${guide}`}
                />
              </section>
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}
