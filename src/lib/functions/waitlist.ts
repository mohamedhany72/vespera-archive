import { createServerFn } from '@tanstack/react-start'

import { joinWaitlistSchema } from '#/lib/validators/waitlist'
import { addToWaitlist } from '#/server/waitlist.server'

export const joinRestockWaitlist = createServerFn({ method: 'POST' })
  .validator(joinWaitlistSchema)
  .handler(({ data }) => addToWaitlist(data))
