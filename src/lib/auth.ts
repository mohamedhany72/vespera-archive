import { betterAuth } from 'better-auth'
import { tanstackStartCookies } from 'better-auth/tanstack-start'

import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { db } from '../db/index'

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: 'pg' }),

  emailAndPassword: {
    enabled: true,
  },
  user: {
    // No email service is connected, so a new address counts at once.
    changeEmail: { enabled: true, updateEmailWithoutVerification: true },
    deleteUser: { enabled: true },
  },
  plugins: [tanstackStartCookies()],
})
