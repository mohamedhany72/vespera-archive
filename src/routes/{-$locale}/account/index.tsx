import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useIntlayer } from 'react-intlayer'

import { AccountPage } from '#/components/account/account-page'
import { OrderCard } from '#/components/order/order-card'
import { buttonVariants } from '#/components/ui/button'
import { getMyOrders } from '#/lib/functions/orders'
import { privateHead, privatePage } from '#/lib/head'
import { toLocale } from '#/lib/locale'

export const Route = createFileRoute('/{-$locale}/account/')({
  // The server function checks the session itself. This only decides which page
  // to show, and nothing is read for a visitor who is not signed in.
  beforeLoad: async ({ params }) => {
    const mine = await getMyOrders({
      data: { locale: toLocale(params.locale) },
    })
    if (!mine) throw redirect({ to: '/{-$locale}/sign-in', params })
    return { mine }
  },
  loader: ({ context }) => context.mine,
  head: ({ params }) =>
    privateHead(
      getIntlayer('common', toLocale(params.locale)).account.orders,
      params,
    ),
  headers: privatePage,
  preload: false,
  component: Account,
})

function Account() {
  const text = useIntlayer('order')
  const { account } = useIntlayer('common')
  const { email, orders } = Route.useLoaderData()
  return (
    <AccountPage title={account.orders} email={email}>
      {orders.length === 0 ? (
        <div>
          <p className="pb-6 text-body">{text.noOrders}</p>
          <Link to="/{-$locale}/collection" className={buttonVariants()}>
            {text.shopTheCollection}
          </Link>
        </div>
      ) : (
        <div className="grid gap-grid lg:grid-cols-2 lg:items-start">
          {orders.map((order) => (
            <OrderCard key={order.reference} order={order} />
          ))}
        </div>
      )}
    </AccountPage>
  )
}
