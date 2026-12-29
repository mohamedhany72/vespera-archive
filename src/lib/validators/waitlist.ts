import { z } from 'zod'

import { emailField, localeField } from './fields'

export const waitlistFormSchema = z.object({ email: emailField })

export const joinWaitlistSchema = waitlistFormSchema.extend({
  variantId: z.uuid(),
  locale: localeField,
})
