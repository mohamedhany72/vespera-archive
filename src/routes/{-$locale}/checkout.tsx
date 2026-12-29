import { revalidateLogic, useForm } from '@tanstack/react-form'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { getIntlayer } from 'intlayer'
import { useEffect, useRef, useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { BagLine } from '#/components/bag/bag-line'
import { Page } from '#/components/layout/page'
import { Totals } from '#/components/order/totals'
import { Button, buttonVariants } from '#/components/ui/button'
import { Field, TextField } from '#/components/ui/form-field'
import { RadioOptions } from '#/components/ui/radio-options'
import { Select } from '#/components/ui/select'
import { useSiteLocale } from '#/hooks/use-locale'
import { emptyBag, refreshBag, useBag, useFreshBag } from '#/lib/bag'
import type { DeliveryMethod, Governorate, PaymentMethod } from '#/lib/commerce'
import {
  DELIVERY_CENTS,
  EXPRESS_GOVERNORATES,
  GOVERNORATES,
} from '#/lib/commerce'
import { createOrder } from '#/lib/functions/orders'
import { pageHead } from '#/lib/head'
import { formatPrice, toLocale } from '#/lib/locale'
import { checkoutSchema } from '#/lib/validators/order'

export const Route = createFileRoute('/{-$locale}/checkout')({
  head: ({ params }) =>
    pageHead(getIntlayer('checkout', toLocale(params.locale)).title, params),
  component: Checkout,
})

type Problem = 'out_of_stock' | 'price_changed' | 'server'

function Checkout() {
  const text = useIntlayer('checkout')
  const bagText = useIntlayer('bag')
  const { errors, delivery: deliveryTitle, tryAgain } = useIntlayer('common')
  const locale = useSiteLocale()
  const navigate = useNavigate()
  const place = useServerFn(createOrder)
  const bag = useBag()
  const [problem, setProblem] = useState<Problem | null>(null)
  // One key per attempt to buy this bag. It survives a double tap or a retry
  // after a lost answer, and changes once the server has refused.
  const key = useRef<string | null>(null)
  const formElement = useRef<HTMLFormElement>(null)
  useFreshBag(locale, true)

  const form = useForm({
    defaultValues: {
      email: '',
      mobile: '',
      fullName: '',
      governorate: '' as Governorate | '',
      area: '',
      street: '',
      delivery: 'standard' as DeliveryMethod,
      payment: 'cash' as PaymentMethod,
    },
    validationLogic: revalidateLogic(),
    validators: { onDynamic: checkoutSchema },
    onSubmitInvalid: () => {
      requestAnimationFrame(() =>
        formElement.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus(),
      )
    },
    onSubmit: async ({ value }) => {
      setProblem(null)
      key.current ??= crypto.randomUUID()
      try {
        const customer = checkoutSchema.parse(value)
        const result = await place({
          data: {
            customer,
            items: bag.items.map(({ id, qty }) => ({ variantId: id, qty })),
            shownTotalCents:
              bag.subtotalCents + DELIVERY_CENTS[customer.delivery],
            idempotencyKey: key.current,
          },
        })
        if (!result.ok) {
          key.current = null
          setProblem(result.reason)
          await refreshBag(locale)
          return
        }
        await navigate({
          to: '/{-$locale}/order-placed',
          search: { token: result.token },
          replace: true,
        })
        emptyBag()
      } catch {
        setProblem('server')
      }
    },
  })

  // A changed bag is a different order.
  const signature = bag.items.map(({ id, qty }) => `${id}${qty}`).join()
  useEffect(() => {
    key.current = null
  }, [signature])

  if (bag.ready && bag.count === 0) {
    return (
      <Page footer={false}>
        <div className="shell pt-10 pb-section lg:pt-24">
          <h1 className="font-display text-display-lg">{bagText.emptyTitle}</h1>
          <p className="pt-4 pb-8 text-body text-muted-foreground">
            {bagText.emptyText}
          </p>
          <Link to="/{-$locale}/collection" className={buttonVariants()}>
            {bagText.keepShopping}
          </Link>
        </div>
      </Page>
    )
  }

  const heading = 'pb-4 text-title font-medium'
  const pair = 'grid gap-x-4 lg:grid-cols-2'
  return (
    <Page footer={false}>
      <form
        ref={formElement}
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          void form.handleSubmit()
        }}
        className="shell grid gap-10 pt-10 pb-section lg:grid-cols-[768fr_480fr] lg:items-start lg:gap-24 lg:pt-16"
      >
        <div className="min-w-0">
          <h1 className="pb-8 font-display text-display-md">{text.title}</h1>

          <section className="pb-6">
            <h2 className={heading}>{text.contact}</h2>
            <div className={pair}>
              <form.Field name="email">
                {(field) => (
                  <TextField
                    field={field}
                    code
                    label={text.email.value}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                  />
                )}
              </form.Field>
              <form.Field name="mobile">
                {(field) => (
                  <TextField
                    field={field}
                    code
                    label={text.mobile.value}
                    type="text"
                    inputMode="tel"
                    autoComplete="tel-national"
                  />
                )}
              </form.Field>
            </div>
          </section>

          <section className="pb-6">
            <h2 className={heading}>{text.address}</h2>
            <div className={pair}>
              <form.Field name="fullName">
                {(field) => (
                  <TextField
                    field={field}
                    label={text.fullName.value}
                    autoComplete="name"
                  />
                )}
              </form.Field>
              <form.Field
                name="governorate"
                listeners={{
                  onChange: ({ value }) => {
                    if (!EXPRESS_GOVERNORATES.includes(value)) {
                      form.setFieldValue('delivery', 'standard')
                    }
                  },
                }}
              >
                {(field) => (
                  <Field field={field} label={text.governorate.value}>
                    {(control) => (
                      <Select
                        {...control}
                        options={GOVERNORATES.map((item) => ({
                          value: item.id,
                          label: item[locale],
                        }))}
                        value={field.state.value || null}
                        onValueChange={(value) => field.handleChange(value)}
                        onBlur={field.handleBlur}
                        placeholder={text.chooseGovernorate.value}
                      />
                    )}
                  </Field>
                )}
              </form.Field>
              <form.Field name="area">
                {(field) => (
                  <TextField
                    field={field}
                    label={text.area.value}
                    autoComplete="address-level2"
                  />
                )}
              </form.Field>
              <form.Field name="street">
                {(field) => (
                  <TextField
                    field={field}
                    label={text.street.value}
                    autoComplete="street-address"
                  />
                )}
              </form.Field>
            </div>
          </section>

          <section className="pb-12">
            <h2 id="delivery-title" className={heading}>
              {deliveryTitle}
            </h2>
            <form.Subscribe
              selector={(state) => ({
                delivery: state.values.delivery,
                governorate: state.values.governorate,
              })}
            >
              {({ delivery, governorate }) => (
                <RadioOptions
                  labelledBy="delivery-title"
                  value={delivery}
                  onValueChange={(value) =>
                    form.setFieldValue('delivery', value)
                  }
                  options={[
                    {
                      value: 'standard',
                      label: text.methods.standard.value,
                      note: text.methods.standardNote.value,
                      price: formatPrice(DELIVERY_CENTS.standard, locale),
                    },
                    {
                      value: 'express',
                      label: text.methods.express.value,
                      note: text.methods.expressNote.value,
                      price: formatPrice(DELIVERY_CENTS.express, locale),
                      disabled:
                        governorate !== '' &&
                        !EXPRESS_GOVERNORATES.includes(governorate),
                    },
                  ]}
                />
              )}
            </form.Subscribe>
          </section>

          <section>
            <h2 id="payment-title" className={heading}>
              {text.payment}
            </h2>
            <form.Subscribe selector={(state) => state.values.payment}>
              {(payment) => (
                <RadioOptions
                  labelledBy="payment-title"
                  value={payment}
                  onValueChange={(value) =>
                    form.setFieldValue('payment', value)
                  }
                  options={[
                    {
                      value: 'cash',
                      label: text.methods.cash.value,
                      note: text.methods.cashNote.value,
                    },
                    {
                      value: 'card',
                      label: text.methods.card.value,
                      note: text.methods.cardNote.value,
                    },
                    {
                      value: 'fawry',
                      label: text.methods.fawry.value,
                      note: text.methods.fawryNote.value,
                    },
                  ]}
                />
              )}
            </form.Subscribe>
          </section>
        </div>

        <aside className="border bg-card p-5 lg:sticky lg:top-24 lg:p-8">
          <h2 className="pb-5 font-display text-display-sm">
            {text.yourOrder}
          </h2>
          {bag.failed && !bag.complete ? (
            <div className="pb-6">
              <p className="pb-4 text-body">{bagText.failed}</p>
              <Button variant="outline" onClick={() => void refreshBag(locale)}>
                {tryAgain}
              </Button>
            </div>
          ) : bag.complete && bag.ready ? (
            <ul className="grid gap-6 pb-6">
              {bag.items.map((item) => (
                <BagLine key={item.id} item={item} compact />
              ))}
            </ul>
          ) : (
            <div aria-hidden className="mb-6 h-32 bg-muted" />
          )}
          <form.Subscribe
            selector={(state) => ({
              delivery: state.values.delivery,
              payment: state.values.payment,
              submitting: state.isSubmitting,
            })}
          >
            {({ delivery, payment, submitting }) => (
              <div className="border-t pt-6">
                <Totals
                  subtotalCents={bag.subtotalCents}
                  deliveryCents={DELIVERY_CENTS[delivery]}
                />
                <Button
                  type="submit"
                  variant="brand"
                  className="mt-6 w-full"
                  disabled={submitting || !bag.complete || bag.blocked}
                >
                  {text.placeOrder}
                </Button>
                {problem && (
                  <p role="alert" className="pt-4 text-label text-destructive">
                    {problem === 'out_of_stock'
                      ? text.outOfStock
                      : problem === 'price_changed'
                        ? text.priceChanged
                        : errors.server}
                  </p>
                )}
                <p className="min-h-9 pt-4 text-caption text-muted-foreground">
                  {payment === 'cash' && text.youPayCash}
                </p>
              </div>
            )}
          </form.Subscribe>
        </aside>
      </form>
    </Page>
  )
}
