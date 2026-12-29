import { createFileRoute } from '@tanstack/react-router'

import { readQuickSizes } from '#/server/catalog.server'

export const Route = createFileRoute('/api/garments/$slug/stock')({
  server: {
    handlers: {
      GET: async ({ params }) =>
        Response.json(await readQuickSizes(params.slug), {
          headers: { 'Cache-Control': 'no-store' },
        }),
    },
  },
})
