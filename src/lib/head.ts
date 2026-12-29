import { getIntlayer } from 'intlayer'

import { toLocale } from './locale'

/** Title and description of a page. */
export function pageHead(
  title: string,
  params: { locale?: string },
  description?: string,
) {
  const text =
    description ??
    getIntlayer('common', toLocale(params.locale)).siteDescription
  const full = title.startsWith('Vespera')
    ? title
    : `${title} | Vespera Archive`
  return {
    meta: [
      { title: full },
      { name: 'description', content: text },
      { property: 'og:title', content: full },
      { property: 'og:description', content: text },
      { property: 'og:type', content: 'website' },
    ],
  }
}

/** Pages without personal data. A shared cache may answer while it refreshes. */
export const publicPage = () => ({
  'Cache-Control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=300',
})
