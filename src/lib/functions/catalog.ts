import { createServerFn } from '@tanstack/react-start'

import {
  catalogInputSchema,
  garmentInputSchema,
} from '#/lib/validators/catalog'
import {
  readCatalog,
  readGarment,
  readSizeGuides,
} from '#/server/catalog.server'

export type {
  GarmentCard,
  GarmentDetail,
  SizeRow,
  VariantStock,
} from '#/server/catalog.server'

export const getLookbookCatalog = createServerFn({ method: 'GET' })
  .validator(catalogInputSchema)
  .handler(({ data }) => readCatalog(data))

export const getGarment = createServerFn({ method: 'GET' })
  .validator(garmentInputSchema)
  .handler(({ data }) => readGarment(data.slug, data.locale))

export const getSizeGuides = createServerFn({ method: 'GET' }).handler(() =>
  readSizeGuides(),
)
