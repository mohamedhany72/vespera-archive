import type { SQL } from 'drizzle-orm'
import { and, asc, desc, eq, exists, gt, inArray, or, sql } from 'drizzle-orm'

import { db } from '#/db/index'
import { garments, garmentVariants, sizeGuides } from '#/db/schema'
import type { Category, Dye, Size, SizeGuide } from '#/lib/commerce'
import { MAX_QTY, SIZES } from '#/lib/commerce'
import type { Locale } from '#/lib/locale'
import type { PhotoKey } from '#/lib/photos.gen'
import type { CatalogInput } from '#/lib/validators/catalog'

export type GarmentCard = {
  slug: string
  name: string
  fabric: string
  priceCents: number
  photo: PhotoKey
  photoFeature: PhotoKey | null
  /** Shown on hover, when the garment has a second photo of the other kind. */
  photoAlternate: PhotoKey | null
}

type GarmentRow = typeof garments.$inferSelect

function toCard(row: GarmentRow, locale: Locale): GarmentCard {
  const others = [row.photoFlat, row.photoWorn].filter(
    (photo) => photo !== null && photo !== row.photo,
  )
  return {
    slug: row.slug,
    name: locale === 'ar' ? row.nameAr : row.nameEn,
    fabric: locale === 'ar' ? row.fabricAr : row.fabricEn,
    priceCents: row.priceCents,
    photo: row.photo as PhotoKey,
    photoFeature: row.photoFeature as PhotoKey | null,
    photoAlternate: (others[0] as PhotoKey | undefined) ?? null,
  }
}

// Arabic is typed with and without vowel marks, and with several forms of alef.
const plain = (value: SQL | string) =>
  sql`translate(regexp_replace(lower(${value}), '[\u064B-\u0652\u0640]', '', 'g'), 'أإآةى', 'اااهي')`

function matches(query: string, locale: Locale) {
  const pattern = `%${query.replace(/[\\%_]/g, '\\$&')}%`
  const columns =
    locale === 'ar'
      ? [garments.nameAr, garments.fabricAr]
      : [garments.nameEn, garments.fabricEn]
  return or(
    ...columns.map(
      (column) => sql`${plain(sql`${column}`)} like ${plain(pattern)}`,
    ),
  )
}

export async function readCatalog(input: CatalogInput) {
  const { locale, category, color, size, sort, query, featured } = input

  const inScope = and(
    category ? eq(garments.category, category) : undefined,
    featured ? eq(garments.featured, true) : undefined,
    query ? matches(query, locale) : undefined,
    color
      ? exists(
          db
            .select({ one: sql`1` })
            .from(garmentVariants)
            .where(
              and(
                eq(garmentVariants.garmentId, garments.id),
                eq(garmentVariants.color, color),
              ),
            ),
        )
      : undefined,
  )

  const inStock = and(
    eq(garmentVariants.garmentId, garments.id),
    gt(garmentVariants.stockQty, 0),
    color ? eq(garmentVariants.color, color) : undefined,
  )

  const [rows, stocked] = await Promise.all([
    db
      .select()
      .from(garments)
      .where(
        and(
          inScope,
          size
            ? exists(
                db
                  .select({ one: sql`1` })
                  .from(garmentVariants)
                  .where(and(inStock, eq(garmentVariants.size, size))),
              )
            : undefined,
        ),
      )
      .orderBy(
        sort === 'price-asc'
          ? asc(garments.priceCents)
          : sort === 'price-desc'
            ? desc(garments.priceCents)
            : desc(garments.releasedAt),
      ),
    // Sizes that exist in stock before the size filter, so the size row can
    // mark the ones that would lead to an empty page.
    db
      .selectDistinct({ size: garmentVariants.size })
      .from(garmentVariants)
      .innerJoin(garments, inStock)
      .where(inScope),
  ])

  const available = new Set(stocked.map((row) => row.size))
  return {
    items: rows.map((row) => toCard(row, locale)),
    soldOutSizes: SIZES.filter((option) => !available.has(option)),
  }
}

export type VariantStock = {
  id: string
  size: Size
  color: Dye
  /** Capped, so the exact stock level stays private. */
  available: number
}

const toStock = (row: typeof garmentVariants.$inferSelect): VariantStock => ({
  id: row.id,
  size: row.size,
  color: row.color,
  available: Math.min(row.stockQty, MAX_QTY),
})

const bySize = (a: { size: Size }, b: { size: Size }) =>
  SIZES.indexOf(a.size) - SIZES.indexOf(b.size)

export type SizeRow = {
  size: Size
  /** Centimetres, in the order of the table's columns. */
  values: [number, number, number, number]
}

export async function readSizeGuides(
  guide?: SizeGuide,
): Promise<Record<SizeGuide, Array<SizeRow>>> {
  const rows = await db
    .select()
    .from(sizeGuides)
    .where(guide ? eq(sizeGuides.guide, guide) : undefined)
  const result: Record<SizeGuide, Array<SizeRow>> = {
    outerwear: [],
    knitwear: [],
    bottoms: [],
  }
  for (const row of rows.sort(bySize)) {
    const values =
      row.guide === 'bottoms'
        ? [row.waist, row.hip, row.rise, row.inseam]
        : [row.chest, row.shoulder, row.sleeve, row.length]
    result[row.guide].push({
      size: row.size,
      values: values.map((value) => value ?? 0) as SizeRow['values'],
    })
  }
  return result
}

export type GarmentDetail = {
  slug: string
  category: Category
  name: string
  description: string
  material: string
  madeOf: string
  care: string
  weightGsm: number
  weightLevel: number
  drape: string
  drapeLevel: number
  priceCents: number
  sizeGuide: SizeGuide
  photo: PhotoKey
  photoFlat: PhotoKey | null
  photoWorn: PhotoKey | null
  colors: Array<Dye>
  variants: Array<VariantStock>
  sizeRows: Array<SizeRow>
}

export async function readGarment(
  slug: string,
  locale: Locale,
): Promise<GarmentDetail | null> {
  const row = await db.query.garments.findFirst({
    where: eq(garments.slug, slug),
    with: { variants: true },
  })
  if (!row) return null
  const guides = await readSizeGuides(row.sizeGuide)
  const pick = (en: string, ar: string) => (locale === 'ar' ? ar : en)
  const ranked = [...row.variants].sort((a, b) => a.colorRank - b.colorRank)
  return {
    slug: row.slug,
    category: row.category,
    name: pick(row.nameEn, row.nameAr),
    description: pick(row.descriptionEn, row.descriptionAr),
    material: pick(row.materialEn, row.materialAr),
    madeOf: pick(row.madeOfEn, row.madeOfAr),
    care: pick(row.careEn, row.careAr),
    weightGsm: row.weightGsm,
    weightLevel: row.weightLevel,
    drape: pick(row.drapeEn, row.drapeAr),
    drapeLevel: row.drapeLevel,
    priceCents: row.priceCents,
    sizeGuide: row.sizeGuide,
    photo: row.photo as PhotoKey,
    photoFlat: row.photoFlat as PhotoKey | null,
    photoWorn: row.photoWorn as PhotoKey | null,
    colors: [...new Set(ranked.map((variant) => variant.color))],
    variants: ranked.map(toStock).sort(bySize),
    sizeRows: guides[row.sizeGuide],
  }
}

/** Sizes of the photographed colour, for the quick size picker on cards. */
export async function readQuickSizes(slug: string) {
  const rows = await db
    .select({ variant: garmentVariants })
    .from(garmentVariants)
    .innerJoin(garments, eq(garments.id, garmentVariants.garmentId))
    .where(and(eq(garments.slug, slug), eq(garmentVariants.colorRank, 0)))
  return rows.map(({ variant }) => toStock(variant)).sort(bySize)
}

export type BagDetail = VariantStock & {
  slug: string
  name: string
  photo: PhotoKey
  priceCents: number
}

export async function readBag(
  variantIds: Array<string>,
  locale: Locale,
): Promise<Array<BagDetail>> {
  if (variantIds.length === 0) return []
  const rows = await db
    .select({ variant: garmentVariants, garment: garments })
    .from(garmentVariants)
    .innerJoin(garments, eq(garments.id, garmentVariants.garmentId))
    .where(inArray(garmentVariants.id, variantIds))
  return rows.map(({ variant, garment }) => ({
    ...toStock(variant),
    slug: garment.slug,
    name: locale === 'ar' ? garment.nameAr : garment.nameEn,
    photo: (garment.photoFlat ?? garment.photo) as PhotoKey,
    priceCents: garment.priceCents,
  }))
}
