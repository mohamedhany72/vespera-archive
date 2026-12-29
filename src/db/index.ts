import { Pool as NeonPool } from '@neondatabase/serverless'
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-serverless'
import { drizzle as drizzleNode } from 'drizzle-orm/node-postgres'

import * as schema from './schema.ts'

function connect() {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL is not set.')

  // Neon speaks Postgres over WebSockets, which keeps interactive transactions
  // available on serverless hosts. Anything else is a plain Postgres server.
  if (new URL(url).hostname.endsWith('.neon.tech')) {
    return drizzleNeon(new NeonPool({ connectionString: url }), { schema })
  }
  return drizzleNode(url, { schema }) as unknown as ReturnType<
    typeof drizzleNeon<typeof schema>
  >
}

export const db = connect()
