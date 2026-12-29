import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'

import { buttonVariants } from '#/components/ui/button'
import { Photo } from '#/components/ui/photo'
import { useSiteLocale } from '#/hooks/use-locale'
import { formatPrice } from '#/lib/locale'

import { Page } from './page'

// Written into the page, so it still helps when the database is the problem.
export function NotFoundPage() {
  const text = useIntlayer('help')
  const locale = useSiteLocale()
  const suggestions = [
    {
      slug: 'limestone-jacket',
      photo: 'limestone',
      name: text.limestone,
      fabric: text.limestoneFabric,
      price: 11_600_00,
    },
    {
      slug: 'halflight-knit',
      photo: 'knit',
      name: text.halflight,
      fabric: text.halflightFabric,
      price: 6_200_00,
    },
  ] as const
  return (
    <Page>
      <div className="shell grid gap-12 pt-10 pb-section lg:grid-cols-[588fr_660fr] lg:gap-24 lg:pt-24">
        <div>
          <h1 className="font-display text-display-lg">{text.notFoundTitle}</h1>
          <p className="max-w-110 pt-4 text-body text-muted-foreground">
            {text.notFoundText}
          </p>
          <div className="flex flex-wrap gap-3 pt-8">
            <Link
              to="/{-$locale}/collection"
              className={buttonVariants({ className: 'max-lg:w-full' })}
            >
              {text.shopTheCollection}
            </Link>
            <Link
              to="/{-$locale}"
              className={buttonVariants({
                variant: 'outline',
                className: 'max-lg:w-full',
              })}
            >
              {text.goHome}
            </Link>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-grid">
          {suggestions.map((item) => (
            <li key={item.slug}>
              <Link to="/{-$locale}/garment/$slug" params={{ slug: item.slug }}>
                <Photo
                  name={item.photo}
                  alt=""
                  sizes="(min-width: 64rem) 25vw, 50vw"
                  className="aspect-3/4"
                />
                <span className="block pt-3 text-title font-medium">
                  {item.name}
                </span>
                <span className="block pt-0.5 text-label text-muted-foreground">
                  {item.fabric}
                </span>
                <span className="block pt-0.5 text-label font-medium tabular-nums">
                  {formatPrice(item.price, locale)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Page>
  )
}
