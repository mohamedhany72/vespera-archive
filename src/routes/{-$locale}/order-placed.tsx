import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useIntlayer } from 'react-intlayer'

import { Page } from '#/components/layout/page'
import { Totals } from '#/components/order/totals'
import { buttonVariants } from '#/components/ui/button'
import { Photo } from '#/components/ui/photo'
import { useSiteLocale } from '#/hooks/use-locale'
import { getOrderByToken } from '#/lib/functions/orders'
import { pageHead } from '#/lib/head'
import { formatDay, formatPrice, toLocale } from '#/lib/locale'
import { cn } from '#/lib/utils'
import { orderTokenSearchSchema } from '#/lib/validators/order'

export const Route = createFileRoute('/{-$locale}/order-placed')({
  validateSearch: orderTokenSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: async ({ params, deps }) => {
    const order = deps.token
      ? await getOrderByToken({
          data: { token: deps.token, locale: toLocale(params.locale) },
        })
      : null
    if (!order) throw notFound()
    return order
  },
  head: ({ params }) => {
    const { placedTitle } = getIntlayer('checkout', toLocale(params.locale))
    const head = pageHead(placedTitle, params)
    return {
      meta: [
        ...head.meta,
        { name: 'robots', content: 'noindex' },
        // The address holds the key to this order. Keep it out of other sites.
        { name: 'referrer', content: 'no-referrer' },
      ],
    }
  },
  headers: () => ({ 'Cache-Control': 'private, no-store' }),
  component: OrderPlaced,
})

function OrderPlaced() {
  const text = useIntlayer('checkout')
  const { sizeOf } = useIntlayer('common')
  const order = Route.useLoaderData()
  const { token } = Route.useSearch()
  const locale = useSiteLocale()
  return (
    <Page>
      <div className="shell grid gap-10 pt-10 pb-section lg:grid-cols-[768fr_480fr] lg:items-start lg:gap-24 lg:pt-24">
        <div>
          <h1 className="font-display text-display-md lg:text-display-lg">
            {text.placedTitle}
          </h1>
          <p className="pt-4 pb-6 text-body break-words text-muted-foreground">
            {text.placedText({
              reference: order.reference,
              email: order.email,
            })}
          </p>
          <Link
            to="/{-$locale}/find-order"
            search={{ token }}
            className={cn(buttonVariants(), 'max-lg:w-full')}
          >
            {text.follow}
          </Link>
        </div>
        <section className="border bg-card p-5 lg:p-8">
          <h2 className="pb-5 font-display text-display-sm">
            {text.arrivesBy({ day: formatDay(order.arrivesOn, locale) })}
          </h2>
          <ul className="grid gap-6 pb-6">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-4 text-label">
                <Photo
                  name={item.photo}
                  alt=""
                  sizes="60px"
                  className="h-20 w-15 shrink-0"
                />
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-muted-foreground">
                    {sizeOf({ size: item.size })}
                    {item.qty > 1 && ` × ${item.qty}`}
                  </p>
                </div>
                <p className="font-medium tabular-nums">
                  {formatPrice(item.unitPriceCents * item.qty, locale)}
                </p>
              </li>
            ))}
          </ul>
          <div className="border-t pt-6">
            <Totals
              subtotalCents={order.subtotalCents}
              deliveryCents={order.deliveryCents}
            />
          </div>
        </section>
      </div>
    </Page>
  )
}
