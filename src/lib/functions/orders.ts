import { createServerFn } from '@tanstack/react-start'
import { getRequestHeaders } from '@tanstack/react-start/server'
import { z } from 'zod'

import { auth } from '#/lib/auth'
import { localeField } from '#/lib/validators/fields'
import {
  createOrderSchema,
  orderLookupInputSchema,
  orderTokenSchema,
} from '#/lib/validators/order'
import {
  findOrderByReference,
  findOrderByToken,
  listOrdersOf,
  mayLookUp,
  placeOrder,
} from '#/server/orders.server'

export type { OrderView } from '#/server/orders.server'

export const createOrder = createServerFn({ method: 'POST' })
  .validator(createOrderSchema)
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })
    return placeOrder(data, session?.user.id ?? null)
  })

export const getOrderByReference = createServerFn({ method: 'POST' })
  .validator(orderLookupInputSchema)
  .handler(async ({ data }) => {
    if (!mayLookUp(data.reference)) return { status: 'limited' as const }
    const order = await findOrderByReference(
      data.reference,
      data.contact,
      data.locale,
    )
    return order
      ? { status: 'found' as const, order }
      : { status: 'missing' as const }
  })

export const getOrderByToken = createServerFn({ method: 'GET' })
  .validator(orderTokenSchema)
  .handler(({ data }) => findOrderByToken(data.token, data.locale))

/** Null when nobody is signed in. */
export const getMyOrders = createServerFn({ method: 'GET' })
  .validator(z.object({ locale: localeField }))
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })
    if (!session) return null
    return {
      email: session.user.email,
      orders: await listOrdersOf(session.user.id, data.locale),
    }
  })
