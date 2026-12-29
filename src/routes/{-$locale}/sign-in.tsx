import { useForm } from '@tanstack/react-form'
import { createFileRoute, useRouter } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Page } from '#/components/layout/page'
import { Button } from '#/components/ui/button'
import { TextField } from '#/components/ui/form-field'
import { authClient } from '#/lib/auth-client'
import { pageHead } from '#/lib/head'
import { toLocale } from '#/lib/locale'
import { signInSchema, signUpSchema } from '#/lib/validators/account'

export const Route = createFileRoute('/{-$locale}/sign-in')({
  head: ({ params }) =>
    pageHead(getIntlayer('order', toLocale(params.locale)).signIn, params),
  component: SignIn,
})

function SignIn() {
  const [creating, setCreating] = useState(false)
  const text = useIntlayer('order')
  return (
    <Page>
      <div className="shell pt-10 pb-section lg:pt-24">
        <div className="max-w-120">
          <h1 className="font-display text-display-md">
            {creating ? text.signUp : text.signIn}
          </h1>
          <p className="pt-4 pb-8 text-body text-muted-foreground">
            {text.signInText}
          </p>
          <AccountForm key={String(creating)} creating={creating} />
          <Button
            variant="link"
            size="target"
            className="font-normal underline"
            onClick={() => setCreating(!creating)}
          >
            {creating ? text.toSignIn : text.toSignUp}
          </Button>
        </div>
      </div>
    </Page>
  )
}

function AccountForm({ creating }: { creating: boolean }) {
  const text = useIntlayer('order')
  const { errors } = useIntlayer('common')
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
            {creating ? text.signUp : text.signIn}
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
