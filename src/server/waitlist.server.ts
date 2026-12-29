import { eq } from 'drizzle-orm'

import { db } from '#/db/index'
import { dropWaitlist, garmentVariants } from '#/db/schema'
import type { Locale } from '#/lib/locale'

export type JoinWaitlistResult =
  | { ok: true; leaveToken: string | null }
  | { ok: false; reason: 'in_stock' | 'unknown' }

export async function addToWaitlist(input: {
  variantId: string
  email: string
  locale: Locale
}): Promise<JoinWaitlistResult> {
  const found = await db
    .select({ stockQty: garmentVariants.stockQty })
    .from(garmentVariants)
    .where(eq(garmentVariants.id, input.variantId))
  const variant = found.at(0)
  if (!variant) return { ok: false, reason: 'unknown' }
  if (variant.stockQty > 0) return { ok: false, reason: 'in_stock' }

  // Someone already on the list gets the same answer without the token, so
  // knowing an address is not enough to take it off the list.
  const added = await db
    .insert(dropWaitlist)
    .values(input)
    .onConflictDoNothing()
    .returning({ leaveToken: dropWaitlist.leaveToken })
  return { ok: true, leaveToken: added.at(0)?.leaveToken ?? null }
}

export async function removeFromWaitlist(leaveToken: string) {
  await db.delete(dropWaitlist).where(eq(dropWaitlist.leaveToken, leaveToken))
}
