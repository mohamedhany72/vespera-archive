import { Outlet, createFileRoute, notFound } from '@tanstack/react-router'

import { isLocaleParam } from '#/lib/locale'

export const Route = createFileRoute('/{-$locale}')({
  beforeLoad: ({ params }) => {
    // English has no prefix, so the only valid first segment is "ar".
    if (!isLocaleParam(params.locale)) throw notFound()
  },
  component: Outlet,
})
