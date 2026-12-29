import { useForm } from '@tanstack/react-form'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useServerFn } from '@tanstack/react-start'
import { getIntlayer } from 'intlayer'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Page } from '#/components/layout/page'
import { OrderCard } from '#/components/order/order-card'
import { Button } from '#/components/ui/button'
import { TextField } from '#/components/ui/form-field'
import { useSiteLocale } from '#/hooks/use-locale'
import type { OrderView } from '#/lib/functions/orders'
import { getOrderByReference, getOrderByToken } from '#/lib/functions/orders'
import { pageHead } from '#/lib/head'
import { toLocale } from '#/lib/locale'
import {
  orderLookupSchema,
  orderTokenSearchSchema,
} from '#/lib/validators/order'

export const Route = createFileRoute('/{-$locale}/find-order')({
  validateSearch: orderTokenSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ params, deps }) =>
    deps.token
      ? getOrderByToken({
          data: { token: deps.token, locale: toLocale(params.locale) },
        })
      : null,
  head: ({ params }) => {
    const head = pageHead(
      getIntlayer('order', toLocale(params.locale)).title,
      params,
    )
    return {
      meta: [...head.meta, { name: 'referrer', content: 'no-referrer' }],
    }
  },
  headers: () => ({ 'Cache-Control': 'private, no-store' }),
  component: FindOrder,
})

function FindOrder() {
  const text = useIntlayer('order')
  const { errors } = useIntlayer('common')
  const locale = useSiteLocale()
  const linked = Route.useLoaderData()
  const lookUp = useServerFn(getOrderByReference)
  const [found, setFound] = useState<OrderView | null>(null)
  const [problem, setProblem] = useState<
    'missing' | 'limited' | 'server' | null
  >(null)
  const order = found ?? linked

  const form = useForm({
    defaultValues: {
      reference: linked?.reference ?? '',
      contact: linked?.email ?? '',
    },
    validators: { onSubmit: orderLookupSchema },
    onSubmit: async ({ value }) => {
      setProblem(null)
      try {
        const result = await lookUp({
          data: { ...orderLookupSchema.parse(value), locale },
        })
        if (result.status === 'found') setFound(result.order)
        else setProblem(result.status)
      } catch {
        setProblem('server')
      }
    },
  })

  return (
    <Page>
      <div className="shell grid gap-10 pt-10 pb-section lg:grid-cols-[688fr_560fr] lg:items-start lg:gap-24 lg:pt-24">
        <div>
          <h1 className="font-display text-display-md lg:text-display-lg">
            {text.title}
          </h1>
          <p className="max-w-130 pt-4 pb-8 text-body text-muted-foreground">
            {text.text}
          </p>
          <form
            noValidate
            className="max-w-120"
            onSubmit={(event) => {
              event.preventDefault()
              void form.handleSubmit()
            }}
          >
            <form.Field name="reference">
              {(field) => (
                <TextField
                  field={field}
                  code
                  label={text.orderNumber.value}
                  autoComplete="off"
                  autoCapitalize="characters"
                  placeholder="VA-20417"
                />
              )}
            </form.Field>
            <form.Field name="contact">
              {(field) => (
                <TextField
                  field={field}
                  code
                  label={text.contact.value}
                  inputMode="email"
                  autoComplete="email"
                />
              )}
            </form.Field>
            <form.Subscribe selector={(state) => state.isSubmitting}>
              {(submitting) => (
                <Button type="submit" className="w-full" disabled={submitting}>
                  {text.findOrder}
                </Button>
              )}
            </form.Subscribe>
            <p
              role="alert"
              className="min-h-10 pt-3 text-label text-destructive"
            >
              {problem === 'missing' && text.missing}
              {problem === 'limited' && text.limited}
              {problem === 'server' && errors.server}
            </p>
          </form>
          <Link
            to="/{-$locale}/account"
            className="inline-flex h-11 items-center text-label underline underline-offset-4"
          >
            {text.accountHint}
          </Link>
        </div>
        <div aria-live="polite">{order && <OrderCard order={order} />}</div>
      </div>
    </Page>
  )
}
