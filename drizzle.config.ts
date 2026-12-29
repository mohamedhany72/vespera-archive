import { defineConfig } from 'drizzle-kit'

import './scripts/env.mjs'

const databaseUrl = process.env.DATABASE_URL

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  ...(databaseUrl ? { dbCredentials: { url: databaseUrl } } : {}),
})
