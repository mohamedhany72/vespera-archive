import { Link, createFileRoute } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useIntlayer } from 'react-intlayer'

import { Page } from '#/components/layout/page'
import { buttonVariants } from '#/components/ui/button'
import { useSiteLocale } from '#/hooks/use-locale'
import { DELIVERY_CENTS } from '#/lib/commerce'
import { pageHead, publicPage } from '#/lib/head'
import { formatPrice, toLocale } from '#/lib/locale'

export const Route = createFileRoute('/{-$locale}/delivery-and-returns')({
  head: ({ params }) =>
    pageHead(
      getIntlayer('common', toLocale(params.locale)).deliveryAndReturns,
      params,
    ),
  headers: publicPage,
  component: DeliveryAndReturns,
})

function DeliveryAndReturns() {
  const text = useIntlayer('help')
  const { methods, payment } = useIntlayer('checkout')
  const { deliveryAndReturns, delivery, findAnOrder } = useIntlayer('common')
  const locale = useSiteLocale()
  const heading = 'pb-4 font-display text-display-md'
  const section = 'scroll-mt-28'
  const row = 'flex justify-between gap-4 border-b py-4 text-label'
  const note = 'block text-caption text-muted-foreground'
  return (
    <Page>
      <div className="shell grid gap-10 pt-10 pb-section lg:grid-cols-[420fr_828fr] lg:gap-24 lg:pt-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="font-display text-display-md lg:text-display-lg">
            {deliveryAndReturns}
          </h1>
          <nav aria-label={deliveryAndReturns.value} className="pt-4">
            {(
              [
                ['delivery', delivery],
                ['returns', text.returns],
                ['exchanges', text.exchanges],
                ['payment', payment],
              ] as const
            ).map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className="block py-1.5 text-label text-muted-foreground transition-colors hover:text-foreground"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="grid gap-16">
          <section id="delivery" className={section}>
            <h2 className={heading}>{delivery}</h2>
            <div className={row}>
              <p>
                <span className="font-medium">{methods.standard}</span>
                <span className={note}>{methods.standardNote}</span>
              </p>
              <p className="font-medium tabular-nums">
                {formatPrice(DELIVERY_CENTS.standard, locale)}
              </p>
            </div>
            <div className={row}>
              <p>
                <span className="font-medium">{methods.express}</span>
                <span className={note}>{methods.expressNote}</span>
              </p>
              <p className="font-medium tabular-nums">
                {formatPrice(DELIVERY_CENTS.express, locale)}
              </p>
            </div>
          </section>
          <section id="returns" className={section}>
            <h2 className={heading}>{text.returns}</h2>
            <p className="text-body text-muted-foreground">
              {text.returnsText}
            </p>
            <ol className="grid gap-3 py-4">
              {[text.stepOne, text.stepTwo, text.stepThree].map(
                (step, index) => (
                  <li key={index} className="flex gap-4 text-body">
                    <span
                      aria-hidden
                      className="w-2.5 font-medium text-brand-text tabular-nums"
                    >
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ),
              )}
            </ol>
            <Link
              to="/{-$locale}/find-order"
              className={buttonVariants({ className: 'max-lg:w-full' })}
            >
              {findAnOrder}
            </Link>
          </section>
          <section id="exchanges" className={section}>
            <h2 className={heading}>{text.exchanges}</h2>
            <p className="text-body">{text.exchangesText}</p>
          </section>
          <section id="payment" className={section}>
            <h2 className={heading}>{payment}</h2>
            {(
              [
                [methods.cash, methods.cashNote],
                [methods.card, methods.cardNote],
                [methods.fawry, methods.fawryNote],
              ] as const
            ).map(([label, detail], index) => (
              <div key={index} className={row}>
                <p>
                  <span className="font-medium">{label}</span>
                  <span className={note}>{detail}</span>
                </p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </Page>
  )
}
