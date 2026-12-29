import { relations, sql } from 'drizzle-orm'
import {
  boolean,
  check,
  date,
  index,
  integer,
  numeric,
  pgEnum,
  pgSequence,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from 'drizzle-orm/pg-core'

import {
  CATEGORIES,
  DELIVERY_METHODS,
  DYES,
  ORDER_STATUSES,
  PAYMENT_METHODS,
  SIZE_GUIDES,
  SIZES,
} from '../lib/commerce.ts'

/* Better Auth */

export const user = pgTable('user', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull().unique(),
  emailVerified: boolean('emailVerified').notNull().default(false),
  image: text('image'),
  createdAt: timestamp('createdAt').notNull().defaultNow(),
  updatedAt: timestamp('updatedAt')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
})

export const session = pgTable(
  'session',
  {
    id: text('id').primaryKey(),
    expiresAt: timestamp('expiresAt').notNull(),
    token: text('token').notNull().unique(),
    createdAt: timestamp('createdAt').notNull().defaultNow(),
    updatedAt: timestamp('updatedAt')
      .notNull()
      .$onUpdate(() => new Date()),
    ipAddress: text('ipAddress'),
    userAgent: text('userAgent'),
    userId: text('userId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
  },
  (table) => [index('session_userId_idx').on(table.userId)],
)

export const account = pgTable(
  'account',
  {
    id: text('id').primaryKey(),
    accountId: text('accountId').notNull(),
    providerId: text('providerId').notNull(),
    userId: text('userId')
      .notNull()
      .references(() => user.id, { onDelete: 'cascade' }),
    accessToken: text('accessToken'),
    refreshToken: text('refreshToken'),
    idToken: text('idToken'),
    accessTokenExpiresAt: timestamp('accessTokenExpiresAt'),
    refreshTokenExpiresAt: timestamp('refreshTokenExpiresAt'),
    scope: text('scope'),
    password: text('password'),
    createdAt: timestamp('createdAt').notNull().defaultNow(),
    updatedAt: timestamp('updatedAt')
      .notNull()
      .$onUpdate(() => new Date()),
  },
  (table) => [index('account_userId_idx').on(table.userId)],
)

export const verification = pgTable(
  'verification',
  {
    id: text('id').primaryKey(),
    identifier: text('identifier').notNull(),
    value: text('value').notNull(),
    expiresAt: timestamp('expiresAt').notNull(),
    createdAt: timestamp('createdAt').notNull().defaultNow(),
    updatedAt: timestamp('updatedAt')
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [index('verification_identifier_idx').on(table.identifier)],
)

/* Catalogue */

export const garmentCategory = pgEnum('garment_category', CATEGORIES)
export const garmentSize = pgEnum('garment_size', SIZES)
export const garmentDye = pgEnum('garment_dye', DYES)
export const sizeGuideKind = pgEnum('size_guide_kind', SIZE_GUIDES)

export const collections = pgTable('collections', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: text('slug').notNull().unique(),
  nameEn: text('name_en').notNull(),
  nameAr: text('name_ar').notNull(),
  releasedAt: timestamp('released_at', { withTimezone: true }).notNull(),
})

export const garments = pgTable(
  'garments',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    collectionId: uuid('collection_id')
      .notNull()
      .references(() => collections.id),
    slug: text('slug').notNull().unique(),
    category: garmentCategory('category').notNull(),
    nameEn: text('name_en').notNull(),
    nameAr: text('name_ar').notNull(),
    descriptionEn: text('description_en').notNull(),
    descriptionAr: text('description_ar').notNull(),
    // Short fabric line on cards, for example "Double-faced wool".
    fabricEn: text('fabric_en').notNull(),
    fabricAr: text('fabric_ar').notNull(),
    // Heading of the fabric panel, for example "The wool".
    materialEn: text('material_en').notNull(),
    materialAr: text('material_ar').notNull(),
    madeOfEn: text('made_of_en').notNull(),
    madeOfAr: text('made_of_ar').notNull(),
    careEn: text('care_en').notNull(),
    careAr: text('care_ar').notNull(),
    weightGsm: integer('weight_gsm').notNull(),
    weightLevel: integer('weight_level').notNull(),
    drapeEn: text('drape_en').notNull(),
    drapeAr: text('drape_ar').notNull(),
    drapeLevel: integer('drape_level').notNull(),
    priceCents: integer('price_cents').notNull(),
    sizeGuide: sizeGuideKind('size_guide').notNull(),
    // Keys into the static photo set. Image bytes never live in Postgres.
    photo: text('photo').notNull(),
    photoFeature: text('photo_feature'),
    photoFlat: text('photo_flat'),
    photoWorn: text('photo_worn'),
    featured: boolean('featured').notNull().default(false),
    releasedAt: timestamp('released_at', { withTimezone: true }).notNull(),
  },
  (table) => [
    index('garments_category_released_idx').on(
      table.category,
      table.releasedAt.desc(),
    ),
    check('garments_price_positive', sql`${table.priceCents} > 0`),
    check('garments_weight_level', sql`${table.weightLevel} between 1 and 5`),
    check('garments_drape_level', sql`${table.drapeLevel} between 1 and 5`),
  ],
)

export const garmentVariants = pgTable(
  'garment_variants',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    garmentId: uuid('garment_id')
      .notNull()
      .references(() => garments.id, { onDelete: 'cascade' }),
    size: garmentSize('size').notNull(),
    color: garmentDye('color').notNull(),
    sku: text('sku').notNull().unique(),
    stockQty: integer('stock_qty').notNull().default(0),
    // Order of the colour on the garment page. 0 is the photographed colour.
    colorRank: integer('color_rank').notNull().default(0),
  },
  (table) => [
    unique('garment_variants_unique').on(
      table.garmentId,
      table.color,
      table.size,
    ),
    check('garment_variants_stock', sql`${table.stockQty} >= 0`),
  ],
)

export const sizeGuides = pgTable(
  'size_guides',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    guide: sizeGuideKind('guide').notNull(),
    size: garmentSize('size').notNull(),
    // Centimetres, measured on the garment. Tops use the first four.
    chest: numeric('chest', { precision: 5, scale: 1, mode: 'number' }),
    shoulder: numeric('shoulder', { precision: 5, scale: 1, mode: 'number' }),
    sleeve: numeric('sleeve', { precision: 5, scale: 1, mode: 'number' }),
    length: numeric('length', { precision: 5, scale: 1, mode: 'number' }),
    waist: numeric('waist', { precision: 5, scale: 1, mode: 'number' }),
    hip: numeric('hip', { precision: 5, scale: 1, mode: 'number' }),
    rise: numeric('rise', { precision: 5, scale: 1, mode: 'number' }),
    inseam: numeric('inseam', { precision: 5, scale: 1, mode: 'number' }),
  },
  (table) => [unique('size_guides_unique').on(table.guide, table.size)],
)

/* Orders */

export const deliveryMethod = pgEnum('delivery_method', DELIVERY_METHODS)
export const paymentMethod = pgEnum('payment_method', PAYMENT_METHODS)
export const orderStatus = pgEnum('order_status', ORDER_STATUSES)
export const paymentStatus = pgEnum('payment_status', ['unpaid', 'paid'])

export const orderNumber = pgSequence('order_number', { startWith: 20418 })

export const orders = pgTable(
  'orders',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    reference: text('reference').notNull().unique(),
    // Unguessable link for the confirmation page.
    accessToken: uuid('access_token').notNull().unique().defaultRandom(),
    // Sent by the checkout form, so a double submit cannot create two orders.
    idempotencyKey: uuid('idempotency_key').notNull().unique(),
    userId: text('user_id').references(() => user.id, { onDelete: 'set null' }),
    email: text('email').notNull(),
    mobile: text('mobile').notNull(),
    fullName: text('full_name').notNull(),
    governorate: text('governorate').notNull(),
    area: text('area').notNull(),
    street: text('street').notNull(),
    delivery: deliveryMethod('delivery').notNull(),
    payment: paymentMethod('payment').notNull(),
    paymentStatus: paymentStatus('payment_status').notNull().default('unpaid'),
    status: orderStatus('status').notNull().default('placed'),
    subtotalCents: integer('subtotal_cents').notNull(),
    deliveryCents: integer('delivery_cents').notNull(),
    totalCents: integer('total_cents').notNull(),
    arrivesOn: date('arrives_on', { mode: 'string' }).notNull(),
    placedAt: timestamp('placed_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    packedAt: timestamp('packed_at', { withTimezone: true }),
    withCourierAt: timestamp('with_courier_at', { withTimezone: true }),
    deliveredAt: timestamp('delivered_at', { withTimezone: true }),
  },
  (table) => [
    index('orders_user_idx').on(table.userId, table.placedAt.desc()),
    check(
      'orders_total',
      sql`${table.totalCents} = ${table.subtotalCents} + ${table.deliveryCents}`,
    ),
  ],
)

export const orderItems = pgTable(
  'order_items',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    orderId: uuid('order_id')
      .notNull()
      .references(() => orders.id, { onDelete: 'cascade' }),
    variantId: uuid('variant_id').references(() => garmentVariants.id, {
      onDelete: 'set null',
    }),
    // Snapshot of what was bought, so later catalogue edits do not rewrite it.
    nameEn: text('name_en').notNull(),
    nameAr: text('name_ar').notNull(),
    photo: text('photo').notNull(),
    size: garmentSize('size').notNull(),
    color: garmentDye('color').notNull(),
    unitPriceCents: integer('unit_price_cents').notNull(),
    qty: integer('qty').notNull(),
  },
  (table) => [
    index('order_items_order_idx').on(table.orderId),
    check('order_items_qty', sql`${table.qty} > 0`),
  ],
)

export const dropWaitlist = pgTable(
  'drop_waitlist',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    variantId: uuid('variant_id')
      .notNull()
      .references(() => garmentVariants.id, { onDelete: 'cascade' }),
    email: text('email').notNull(),
    locale: text('locale').notNull().default('en'),
    // Lets the person who joined leave again without an account.
    leaveToken: uuid('leave_token').notNull().unique().defaultRandom(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    notifiedAt: timestamp('notified_at', { withTimezone: true }),
  },
  (table) => [unique('drop_waitlist_unique').on(table.variantId, table.email)],
)

/* Relations */

export const collectionsRelations = relations(collections, ({ many }) => ({
  garments: many(garments),
}))

export const garmentsRelations = relations(garments, ({ one, many }) => ({
  collection: one(collections, {
    fields: [garments.collectionId],
    references: [collections.id],
  }),
  variants: many(garmentVariants),
}))

export const garmentVariantsRelations = relations(
  garmentVariants,
  ({ one }) => ({
    garment: one(garments, {
      fields: [garmentVariants.garmentId],
      references: [garments.id],
    }),
  }),
)

export const ordersRelations = relations(orders, ({ many }) => ({
  items: many(orderItems),
}))

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
}))

export type Garment = typeof garments.$inferSelect
export type NewGarment = typeof garments.$inferInsert
export type GarmentVariant = typeof garmentVariants.$inferSelect
export type NewGarmentVariant = typeof garmentVariants.$inferInsert
export type SizeGuideRow = typeof sizeGuides.$inferSelect
export type NewSizeGuideRow = typeof sizeGuides.$inferInsert
export type Order = typeof orders.$inferSelect
export type NewOrder = typeof orders.$inferInsert
export type OrderItem = typeof orderItems.$inferSelect
export type WaitlistEntry = typeof dropWaitlist.$inferSelect
