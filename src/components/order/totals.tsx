import { useIntlayer } from 'react-intlayer'

import { useSiteLocale } from '#/hooks/use-locale'
import { formatPrice } from '#/lib/locale'

export function Totals({
  subtotalCents,
  deliveryCents,
}: {
  subtotalCents: number
  deliveryCents: number
}) {
  const text = useIntlayer('common')
  const locale = useSiteLocale()
  const row = 'flex justify-between text-label'
  return (
    <dl className="grid gap-2 tabular-nums">
      <div className={row}>
        <dt className="text-muted-foreground">{text.subtotal}</dt>
        <dd className="font-medium">{formatPrice(subtotalCents, locale)}</dd>
      </div>
      <div className={row}>
        <dt className="text-muted-foreground">{text.delivery}</dt>
        <dd className="font-medium">{formatPrice(deliveryCents, locale)}</dd>
      </div>
      <div className="flex justify-between text-title font-medium">
        <dt>{text.total}</dt>
        <dd>{formatPrice(subtotalCents + deliveryCents, locale)}</dd>
      </div>
    </dl>
  )
}
