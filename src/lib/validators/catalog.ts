import { z } from 'zod'

import { CATEGORIES, DYES, SIZES, SORTS } from '../commerce'
import { localeField } from './fields'

// A shared link can carry anything, so an unknown value is dropped instead of
// failing the page.
export const collectionSearchSchema = z.object({
  category: z.enum(CATEGORIES).optional().catch(undefined),
  color: z.enum(DYES).optional().catch(undefined),
  size: z.enum(SIZES).optional().catch(undefined),
  sort: z.enum(SORTS).optional().catch(undefined),
})
export type CollectionSearch = z.infer<typeof collectionSearchSchema>

export const catalogInputSchema = collectionSearchSchema.extend({
  locale: localeField,
  query: z.string().trim().max(80).optional(),
  featured: z.boolean().optional(),
})
export type CatalogInput = z.infer<typeof catalogInputSchema>

export const garmentSearchSchema = z.object({
  color: z.enum(DYES).optional().catch(undefined),
  size: z.enum(SIZES).optional().catch(undefined),
})

export const garmentInputSchema = z.object({
  locale: localeField,
  slug: z.string().min(1).max(80),
})

export const searchPageSchema = z.object({
  q: z.coerce.string().max(80).optional().catch(undefined),
})
