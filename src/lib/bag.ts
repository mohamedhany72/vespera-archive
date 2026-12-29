import { useEffect } from 'react'
import { z } from 'zod'

import type { BagDetail } from '#/server/catalog.server'

import { apiClient } from './api-client'
import { MAX_QTY } from './commerce'
import type { Locale } from './locale'
import { createStore } from './store'

// The browser remembers only which variants and how many. Names, prices and
// stock always come from the server.
const KEY = 'vespera-bag'

const linesSchema = z.array(
  z.object({
    variantId: z.uuid(),
    qty: z.number().int().min(1).max(MAX_QTY),
  }),
)
type Line = z.infer<typeof linesSchema>[number]

type State = {
  lines: Array<Line>
  details: Record<string, BagDetail>
  /** Language the details were read in. Null means they need a refresh. */
  readIn: Locale | null
  failed: boolean
  ready: boolean
}

function readLines(): Array<Line> {
  try {
    const parsed = linesSchema.safeParse(
      JSON.parse(localStorage.getItem(KEY) ?? '[]'),
    )
    return parsed.success ? parsed.data : []
  } catch {
    return []
  }
}

const empty: State = {
  lines: [],
  details: {},
  readIn: null,
  failed: false,
  ready: false,
}
const store = createStore<State>(empty, () => ({
  ...empty,
  lines: readLines(),
  ready: true,
}))

function save(lines: Array<Line>, rest: Partial<State> = {}) {
  store.set({ ...store.get(), ...rest, lines })
  try {
    localStorage.setItem(KEY, JSON.stringify(lines))
  } catch {
    // Private windows can refuse storage. The bag still works for this visit.
  }
}

let request = 0

export async function refreshBag(locale: Locale) {
  const ids = store.get().lines.map((line) => line.variantId)
  if (ids.length === 0) {
    store.set({ ...store.get(), readIn: locale, failed: false })
    return
  }
  const mine = ++request
  try {
    const { data } = await apiClient.get<Array<BagDetail>>('/bag', {
      params: { ids: ids.join(','), locale },
    })
    if (mine !== request) return
    const asked = new Set(ids)
    const found = Object.fromEntries(data.map((item) => [item.id, item]))
    const { lines, details } = store.get()
    // A variant that left the catalogue leaves the bag. One added while this
    // request was on its way stays.
    save(
      lines.filter(
        ({ variantId }) => !asked.has(variantId) || variantId in found,
      ),
      { details: { ...details, ...found }, readIn: locale, failed: false },
    )
  } catch {
    if (mine === request) store.set({ ...store.get(), failed: true })
  }
}

export function addToBag(detail: BagDetail) {
  const { lines, details } = store.get()
  const line = lines.find(({ variantId }) => variantId === detail.id)
  const limit = Math.min(detail.available, MAX_QTY)
  const next = line
    ? lines.map((item) =>
        item === line
          ? { ...item, qty: Math.max(item.qty, Math.min(item.qty + 1, limit)) }
          : item,
      )
    : [...lines, { variantId: detail.id, qty: 1 }]
  save(next, { details: { ...details, [detail.id]: detail } })
}

export const setBagQty = (variantId: string, qty: number) =>
  save(
    store
      .get()
      .lines.map((line) =>
        line.variantId === variantId
          ? { ...line, qty: Math.min(Math.max(qty, 1), MAX_QTY) }
          : line,
      ),
  )

export const removeFromBag = (variantId: string) =>
  save(store.get().lines.filter((line) => line.variantId !== variantId))

export const emptyBag = () => save([])

export type BagItem = BagDetail & { qty: number }

export function useBag() {
  const { lines, details, ready, failed, readIn } = store.use()
  const items: Array<BagItem> = lines.flatMap(({ variantId, qty }) =>
    variantId in details ? [{ ...details[variantId], qty }] : [],
  )
  return {
    ready,
    failed,
    readIn,
    items,
    count: lines.reduce((sum, line) => sum + line.qty, 0),
    /** False while names and prices are still on their way. */
    complete: items.length === lines.length,
    subtotalCents: items.reduce(
      (sum, item) => sum + item.priceCents * item.qty,
      0,
    ),
    blocked: items.some((item) => item.qty > item.available),
  }
}

/** Reads fresh names, prices and stock while the bag is on screen. */
export function useFreshBag(locale: Locale, visible: boolean) {
  useEffect(() => {
    if (visible) void refreshBag(locale)
  }, [locale, visible])
}

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === KEY) {
      store.set({ ...store.get(), lines: readLines(), readIn: null })
    }
  })
}
