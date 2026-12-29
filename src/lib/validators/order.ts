import { z } from 'zod'

import {
  DELIVERY_METHODS,
  EXPRESS_GOVERNORATES,
  GOVERNORATE_IDS,
  MAX_QTY,
  PAYMENT_METHODS,
} from '../commerce'
import {
  emailField,
  latinDigits,
  localeField,
  mobileField,
  textField,
} from './fields'

export const checkoutSchema = z
  .object({
    email: emailField,
    mobile: mobileField,
    fullName: textField(120),
    governorate: z.enum(GOVERNORATE_IDS, 'required'),
    area: textField(120),
    street: textField(200),
    delivery: z.enum(DELIVERY_METHODS),
    payment: z.enum(PAYMENT_METHODS),
  })
  .refine(
    ({ delivery, governorate }) =>
      delivery !== 'express' || EXPRESS_GOVERNORATES.includes(governorate),
    { path: ['delivery'], message: 'express' },
  )

export const createOrderSchema = z.object({
  customer: checkoutSchema,
  items: z
    .array(
      z.object({
        variantId: z.uuid(),
        qty: z.number().int().min(1).max(MAX_QTY),
      }),
    )
    .min(1)
    .max(30)
    .refine(
      (items) => new Set(items.map((i) => i.variantId)).size === items.length,
    ),
  // The total the customer saw. Never charged: the server works out its own and
  // refuses the order if the two differ.
  shownTotalCents: z.number().int().nonnegative(),
  idempotencyKey: z.uuid(),
})
export type CreateOrderInput = z.infer<typeof createOrderSchema>

export const orderLookupSchema = z.object({
  reference: z
    .string()
    .trim()
    .min(1, 'required')
    .transform((value) => {
      const digits = latinDigits(value).replace(/\D/g, '')
      return digits ? `VA-${digits}` : value
    })
    .refine((value) => /^VA-\d{4,9}$/.test(value), 'orderNumber'),
  contact: z.string().trim().min(1, 'required').max(254, 'required'),
})

export const orderLookupInputSchema = orderLookupSchema.extend({
  locale: localeField,
})
export const orderTokenSchema = z.object({
  token: z.uuid(),
  locale: localeField,
})
export const orderTokenSearchSchema = z.object({
  token: z.uuid().optional().catch(undefined),
})
