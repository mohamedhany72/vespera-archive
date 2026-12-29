import { useForm } from '@tanstack/react-form'
import {
  Link,
  createFileRoute,
  redirect,
  useRouter,
} from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Page } from '#/components/layout/page'
import { Button, buttonVariants } from '#/components/ui/button'
import { TextField } from '#/components/ui/form-field'
import { authClient } from '#/lib/auth-client'
import { getAccount } from '#/lib/functions/account'
import { pageHead, privatePage } from '#/lib/head'
import { toLocale } from '#/lib/locale'
import { refreshSession } from '#/lib/session'
import {
  signInSchema,
  signInSearchSchema,
  signUpSchema,
} from '#/lib/validators/account'

export const Route = createFileRoute('/{-$locale}/sign-in')({
  validateSearch: signInSearchSchema,
  beforeLoad: async ({ params }) => {
    if (await getAccount())
      throw redirect({ to: '/{-$locale}/account', params })
  },
  head: ({ params }) =>
    pageHead(
      getIntlayer('common', toLocale(params.locale)).account.signIn,
      params,
    ),
  headers: privatePage,
  preload: false,
  component: SignIn,
})

function SignIn() {
  const creating = Route.useSearch().create ?? false
  const text = useIntlayer('order')
  const { account } = useIntlayer('common')
  return (
    <Page>
      <div className="shell pt-10 pb-section lg:pt-24">
        <div className="max-w-120">
          <h1 className="font-display text-display-md">
            {creating ? account.create : account.signIn}
          </h1>
          <p className="pt-4 pb-8 text-body text-muted-foreground">
            {text.signInText}
          </p>
          <AccountForm key={String(creating)} creating={creating} />
          <Link
            to="/{-$locale}/sign-in"
            search={creating ? {} : { create: true }}
            replace
            className={buttonVariants({
              variant: 'link',
              size: 'target',
              className: 'font-normal underline',
            })}
          >
            {creating ? text.toSignIn : text.toSignUp}
          </Link>
        </div>
      </div>
    </Page>
  )
}

function AccountForm({ creating }: { creating: boolean }) {
  const text = useIntlayer('order')
  const { errors, account } = useIntlayer('common')
  const router = useRouter()
  const [problem, setProblem] = useState<'credentials' | 'server' | null>(null)
  const schema = creating ? signUpSchema : signInSchema

  const form = useForm({
    defaultValues: { name: '', email: '', password: '' },
    validators: { onSubmit: schema },
    onSubmit: async ({ value }) => {
      setProblem(null)
      const { name, email, password } = schema.parse(value)
      const { error } = creating
        ? await authClient.signUp.email({ name, email, password })
        : await authClient.signIn.email({ email, password })
      if (error) {
        setProblem(
          error.status >= 400 && error.status < 500 && error.status !== 429
            ? 'credentials'
            : 'server',
        )
        return
      }
      await refreshSession()
      await router.navigate({ to: '/{-$locale}/account' })
    },
  })

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        void form.handleSubmit()
      }}
    >
      {creating && (
        <form.Field name="name">
          {(field) => (
            <TextField
              field={field}
              label={text.name.value}
              autoComplete="name"
            />
          )}
        </form.Field>
      )}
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
      <form.Field name="password">
        {(field) => (
          <TextField
            field={field}
            code
            label={text.password.value}
            type="password"
            autoComplete={creating ? 'new-password' : 'current-password'}
          />
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(submitting) => (
          <Button type="submit" className="w-full" disabled={submitting}>
            {creating ? account.create : account.signIn}
          </Button>
        )}
      </form.Subscribe>
      <p role="alert" className="min-h-10 pt-3 text-label text-destructive">
        {problem === 'server' && errors.server}
        {problem === 'credentials' &&
          (creating ? text.emailTaken : text.wrongPassword)}
      </p>
    </form>
  )
}
