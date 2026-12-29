import { and, desc, eq, gte, inArray, or, sql } from 'drizzle-orm'

import { db } from '#/db/index'
import {
  garments,
  garmentVariants,
  orderItems,
  orderNumber,
  orders,
} from '#/db/schema'
import type {
  DeliveryMethod,
  Dye,
  OrderStatus,
  PaymentMethod,
  Size,
} from '#/lib/commerce'
import { DELIVERY_CENTS, DELIVERY_WORKING_DAYS } from '#/lib/commerce'
import type { Locale } from '#/lib/locale'
import { cairoDay } from '#/lib/locale'
import type { PhotoKey } from '#/lib/photos.gen'
import { normaliseMobile } from '#/lib/validators/fields'
import type { CreateOrderInput } from '#/lib/validators/order'

export type CreateOrderResult =
  | { ok: true; token: string }
  | { ok: false; reason: 'out_of_stock' | 'price_changed' }

class OrderRefused extends Error {
  reason: 'out_of_stock' | 'price_changed'

  constructor(reason: 'out_of_stock' | 'price_changed') {
    super(reason)
    this.reason = reason
  }
}

/** Couriers work Sunday to Thursday. */
export function arrivalDay(method: DeliveryMethod, from = new Date()) {
  const day = new Date(`${cairoDay(from)}T12:00:00Z`)
  let left = DELIVERY_WORKING_DAYS[method]
  while (left > 0) {
    day.setUTCDate(day.getUTCDate() + 1)
    const weekday = day.getUTCDay()
    if (weekday !== 5 && weekday !== 6) left -= 1
  }
  return day.toISOString().slice(0, 10)
}

export async function placeOrder(
  { customer, items, shownTotalCents, idempotencyKey }: CreateOrderInput,
  userId: string | null,
): Promise<CreateOrderResult> {
  try {
    return await db.transaction(async (tx) => {
      const priced = await tx
        .select({ variant: garmentVariants, garment: garments })
        .from(garmentVariants)
        .innerJoin(garments, eq(garments.id, garmentVariants.garmentId))
        .where(
          inArray(
            garmentVariants.id,
            items.map((item) => item.variantId),
          ),
        )
      const byId = new Map(priced.map((row) => [row.variant.id, row]))

      // Every order locks its variants in the same sequence, so two orders for
      // the same pieces wait for each other instead of deadlocking.
      const lines = [...items]
        .sort((a, b) => a.variantId.localeCompare(b.variantId))
        .map(({ variantId, qty }) => {
          const row = byId.get(variantId)
          if (!row) throw new OrderRefused('out_of_stock')
          return { ...row, qty }
        })

      const subtotalCents = lines.reduce(
        (sum, { garment, qty }) => sum + garment.priceCents * qty,
        0,
      )
      const deliveryCents = DELIVERY_CENTS[customer.delivery]
      const totalCents = subtotalCents + deliveryCents

      const inserted = await tx
        .insert(orders)
        .values({
          ...customer,
          reference: sql`'VA-' || nextval(${orderNumber.seqName!}::regclass)`,
          idempotencyKey,
          userId,
          subtotalCents,
          deliveryCents,
          totalCents,
          arrivesOn: arrivalDay(customer.delivery),
        })
        .onConflictDoNothing({ target: orders.idempotencyKey })
        .returning({ id: orders.id, token: orders.accessToken })
      const order = inserted.at(0)

      if (!order) {
        // The same form was sent twice. Answer with the order it already made.
        const [existing] = await tx
          .select({ token: orders.accessToken })
          .from(orders)
          .where(eq(orders.idempotencyKey, idempotencyKey))
        return { ok: true, token: existing.token }
      }

      if (totalCents !== shownTotalCents) {
        throw new OrderRefused('price_changed')
      }

      for (const { variant, qty } of lines) {
        const taken = await tx
          .update(garmentVariants)
          .set({ stockQty: sql`${garmentVariants.stockQty} - ${qty}` })
          .where(
            and(
              eq(garmentVariants.id, variant.id),
              gte(garmentVariants.stockQty, qty),
            ),
          )
          .returning({ id: garmentVariants.id })
        if (taken.length === 0) throw new OrderRefused('out_of_stock')
      }

      await tx.insert(orderItems).values(
        lines.map(({ variant, garment, qty }) => ({
          orderId: order.id,
          variantId: variant.id,
          nameEn: garment.nameEn,
          nameAr: garment.nameAr,
          photo: garment.photoFlat ?? garment.photo,
          size: variant.size,
          color: variant.color,
          unitPriceCents: garment.priceCents,
          qty,
        })),
      )
      return { ok: true, token: order.token }
    })
  } catch (error) {
    if (error instanceof OrderRefused)
      return { ok: false, reason: error.reason }
    throw error
  }
}

export type OrderView = {
  reference: string
  email: string
  status: OrderStatus
  payment: PaymentMethod
  arrivesOn: string
  placedAt: string
  packedAt: string | null
  withCourierAt: string | null
  deliveredAt: string | null
  subtotalCents: number
  deliveryCents: number
  totalCents: number
  items: Array<{
    id: string
    name: string
    photo: PhotoKey
    size: Size
    color: Dye
    unitPriceCents: number
    qty: number
  }>
}

type OrderRow = typeof orders.$inferSelect & {
  items: Array<typeof orderItems.$inferSelect>
}

const toView = (row: OrderRow, locale: Locale): OrderView => ({
  reference: row.reference,
  email: row.email,
  status: row.status,
  payment: row.payment,
  arrivesOn: row.arrivesOn,
  placedAt: row.placedAt.toISOString(),
  packedAt: row.packedAt?.toISOString() ?? null,
  withCourierAt: row.withCourierAt?.toISOString() ?? null,
  deliveredAt: row.deliveredAt?.toISOString() ?? null,
  subtotalCents: row.subtotalCents,
  deliveryCents: row.deliveryCents,
  totalCents: row.totalCents,
  items: row.items
    .map((item) => ({
      id: item.id,
      name: locale === 'ar' ? item.nameAr : item.nameEn,
      photo: item.photo as PhotoKey,
      size: item.size,
      color: item.color,
      unitPriceCents: item.unitPriceCents,
      qty: item.qty,
    }))
    .sort((a, b) => b.unitPriceCents - a.unitPriceCents),
})

export async function findOrderByToken(token: string, locale: Locale) {
  const row = await db.query.orders.findFirst({
    where: eq(orders.accessToken, token),
    with: { items: true },
  })
  return row ? toView(row, locale) : null
}

export async function findOrderByReference(
  reference: string,
  contact: string,
  locale: Locale,
) {
  const row = await db.query.orders.findFirst({
    where: and(
      eq(orders.reference, reference),
      or(
        eq(orders.email, contact.toLowerCase()),
        eq(orders.mobile, normaliseMobile(contact)),
      ),
    ),
    with: { items: true },
  })
  return row ? toView(row, locale) : null
}

export async function listOrdersOf(userId: string, locale: Locale) {
  const rows = await db.query.orders.findMany({
    where: eq(orders.userId, userId),
    orderBy: desc(orders.placedAt),
    with: { items: true },
    limit: 50,
  })
  return rows.map((row) => ({
    ...toView(row, locale),
    token: row.accessToken,
  }))
}

// Order numbers run in sequence, so the contact detail is the secret. Ten tries
// per order every ten minutes keeps it from being guessed. The count lives in
// this process: with several instances, move it to a shared store.
const WINDOW_MS = 10 * 60_000
const MAX_TRIES = 10
const tries = new Map<string, { count: number; resetAt: number }>()

export function mayLookUp(reference: string) {
  const now = Date.now()
  if (tries.size > 5_000) {
    for (const [key, entry] of tries) {
      if (entry.resetAt < now) tries.delete(key)
    }
  }
  const entry = tries.get(reference)
  if (!entry || entry.resetAt < now) {
    tries.set(reference, { count: 1, resetAt: now + WINDOW_MS })
    return true
  }
  entry.count += 1
  return entry.count <= MAX_TRIES
}
