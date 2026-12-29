import type { ReactNode } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Meter } from '#/components/ui/meter'

/** Weight and drape, each a word or number above five steps. */
export function Callouts({
  gsm,
  weightLevel,
  drape,
  drapeLevel,
}: {
  gsm: number
  weightLevel: number
  drape: ReactNode
  drapeLevel: number
}) {
  const text = useIntlayer('common')
  const row = 'relative flex justify-between gap-2 pb-2.5 text-caption'
  const meter = 'absolute inset-x-0 bottom-0'
  return (
    <dl className="grid gap-3">
      <div className={row}>
        <dt className="text-muted-foreground">{text.weight}</dt>
        <dd className="font-medium">
          <span data-value className="block">
            {text.gsm({ value: gsm })}
          </span>
          <Meter level={weightLevel} className={meter} />
        </dd>
      </div>
      <div className={row}>
        <dt className="text-muted-foreground">{text.drape}</dt>
        <dd className="font-medium">
          <span data-value className="block">
            {drape}
          </span>
          <Meter level={drapeLevel} className={meter} />
        </dd>
      </div>
    </dl>
  )
}

export function FabricFacts({
  madeOf,
  care,
}: {
  madeOf: ReactNode
  care: ReactNode
}) {
  const text = useIntlayer('garment')
  const row = 'flex justify-between gap-4 text-caption'
  return (
    <dl className="grid gap-4 pt-5">
      <div className={row}>
        <dt className="shrink-0 text-muted-foreground">{text.madeOf}</dt>
        <dd className="text-end font-medium">{madeOf}</dd>
      </div>
      <div className={row}>
        <dt className="shrink-0 text-muted-foreground">{text.care}</dt>
        <dd className="text-end font-medium">{care}</dd>
      </div>
    </dl>
  )
}
