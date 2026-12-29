import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

import { removeFromWaitlist } from '#/server/waitlist.server'

export const Route = createFileRoute('/api/waitlist')({
  server: {
    handlers: {
      DELETE: async ({ request }) => {
        const token = z
          .uuid()
          .safeParse(new URL(request.url).searchParams.get('token'))
        if (!token.success) return new Response(null, { status: 400 })
        await removeFromWaitlist(token.data)
        return new Response(null, { status: 204 })
      },
    },
  },
})
