import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

import { localeField } from '#/lib/validators/fields'
import { readBag } from '#/server/catalog.server'

const querySchema = z.object({
  ids: z
    .string()
    .transform((value) => value.split(','))
    .pipe(z.array(z.uuid()).max(30)),
  locale: localeField,
})

export const Route = createFileRoute('/api/bag')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const query = querySchema.safeParse(
          Object.fromEntries(new URL(request.url).searchParams),
        )
        if (!query.success) return new Response(null, { status: 400 })
        const { ids, locale } = query.data
        return Response.json(await readBag(ids, locale), {
          headers: { 'Cache-Control': 'no-store' },
        })
      },
    },
  },
})
