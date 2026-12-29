import { useIntlayer } from 'react-intlayer'

import { Photo } from '#/components/ui/photo'
import { useSiteLocale } from '#/hooks/use-locale'
import { ORDER_STATUSES } from '#/lib/commerce'
import type { OrderView } from '#/lib/functions/orders'
import {
  cairoDay,
  formatClock,
  formatDay,
  formatMoment,
  formatPrice,
} from '#/lib/locale'
import { cn } from '#/lib/utils'

export function OrderCard({ order }: { order: OrderView }) {
  const text = useIntlayer('order')
  const { pieces } = useIntlayer('common')
  const locale = useSiteLocale()
  const current = ORDER_STATUSES.indexOf(order.status)
  const moment = (iso: string | null) => iso && formatMoment(iso, locale)
  const courierIsToday =
    order.withCourierAt !== null &&
    cairoDay(new Date(order.withCourierAt)) === cairoDay(new Date())
  const steps = [
    { name: text.placed, note: moment(order.placedAt) },
    { name: text.packed, note: moment(order.packedAt) },
    {
      name: text.withCourier,
      note:
        order.withCourierAt && courierIsToday
          ? text.pickedUpToday({ time: formatClock(order.withCourierAt) })
          : moment(order.withCourierAt),
    },
    {
      name: text.delivered,
      note: moment(order.deliveredAt) ?? text.courierCalls,
    },
  ]
  const done = order.status === 'delivered'
  const count = order.items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <section
      aria-labelledby={`order-${order.reference}`}
      className="border bg-card p-5 lg:p-8"
    >
      <h2
        id={`order-${order.reference}`}
        className="font-display text-display-md"
      >
        {steps[current].name}
      </h2>
      <p className="pt-1 pb-8 text-body text-muted-foreground">
        {done
          ? text.arrived({ reference: order.reference })
          : text.arrivesOn({
              reference: order.reference,
              day: formatDay(order.arrivesOn, locale),
            })}
      </p>
      <ol className="px-0.5">
        {steps.map((step, index) => {
          const reached = index <= current
          const isCurrent = index === current && !done
          return (
            <li
              key={index}
              aria-current={isCurrent ? 'step' : undefined}
              className="flex min-h-18 gap-4 last:min-h-0"
            >
              <span aria-hidden className="flex flex-col items-center pt-1.5">
                <span
                  className={cn(
                    'size-3 shrink-0 rounded-full border border-input',
                    reached && 'border-foreground bg-foreground',
                    isCurrent && 'border-brand bg-brand',
                  )}
                />
                {index < steps.length - 1 && (
                  <span
                    className={cn(
                      'my-1 w-px flex-1',
                      index < current ? 'bg-foreground' : 'bg-border',
                    )}
                  />
                )}
              </span>
              <span className="pb-4">
                <span
                  className={cn(
                    'block text-body font-medium',
                    !reached && 'font-normal text-muted-foreground',
                  )}
                >
                  {step.name}
                </span>
                <span className="block text-label text-muted-foreground">
                  {step.note}
                </span>
              </span>
            </li>
          )
        })}
      </ol>
      <div className="flex items-center gap-3 pt-8">
        {order.items.slice(0, 3).map((item) => (
          <Photo
            key={item.id}
            name={item.photo}
            alt={item.name}
            sizes="72px"
            className="h-24 w-18 shrink-0"
          />
        ))}
        <p className="text-label">
          <span className="block font-medium">{pieces({ count })}</span>
          <span className="text-muted-foreground tabular-nums">
            {text.totalIs({ price: formatPrice(order.totalCents, locale) })}
          </span>
        </p>
      </div>
    </section>
  )
}
