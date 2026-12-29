import { useParams } from '@tanstack/react-router'

import { toLocale } from '#/lib/locale'

export function useSiteLocale() {
  return toLocale(useParams({ strict: false }).locale)
}
