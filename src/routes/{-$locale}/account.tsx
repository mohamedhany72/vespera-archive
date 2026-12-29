import {
  Link,
  createFileRoute,
  redirect,
  useRouter,
} from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useIntlayer } from 'react-intlayer'

import { Page } from '#/components/layout/page'
import { OrderCard } from '#/components/order/order-card'
import { Button, buttonVariants } from '#/components/ui/button'
import { authClient } from '#/lib/auth-client'
import { getMyOrders } from '#/lib/functions/orders'
import { pageHead } from '#/lib/head'
import { toLocale } from '#/lib/locale'

export const Route = createFileRoute('/{-$locale}/account')({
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
  head: ({ params }) => {
    const head = pageHead(
      getIntlayer('order', toLocale(params.locale)).accountTitle,
      params,
    )
    return { meta: [...head.meta, { name: 'robots', content: 'noindex' }] }
  },
  headers: () => ({ 'Cache-Control': 'private, no-store' }),
  preload: false,
  component: Account,
})

function Account() {
  const text = useIntlayer('order')
  const { email, orders } = Route.useLoaderData()
  const router = useRouter()
  const signOut = async () => {
    await authClient.signOut()
    await router.invalidate()
  }
  return (
    <Page>
      <div className="shell pt-10 pb-section lg:pt-24">
        <div className="flex flex-col gap-6 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="font-display text-display-md lg:text-display-lg">
              {text.accountTitle}
            </h1>
            <p className="pt-2 text-body break-words text-muted-foreground">
              {text.signedInAs({ email })}
            </p>
          </div>
          <Button variant="outline" onClick={() => void signOut()}>
            {text.signOut}
          </Button>
        </div>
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
      </div>
    </Page>
  )
}
