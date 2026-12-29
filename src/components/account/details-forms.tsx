import { AlertDialog } from '@base-ui/react/alert-dialog'
import { useForm } from '@tanstack/react-form'
import { useNavigate, useRouter } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Button } from '#/components/ui/button'
import { TextField } from '#/components/ui/form-field'
import { useSiteLocale } from '#/hooks/use-locale'
import { authClient } from '#/lib/auth-client'
import { dirOf } from '#/lib/locale'
import type { SessionUser } from '#/lib/session'
import { forgetSession, refreshSession } from '#/lib/session'
import {
  changeEmailSchema,
  changeNameSchema,
  changePasswordSchema,
  confirmPasswordSchema,
} from '#/lib/validators/account'
import { usePausedScroll } from '#/motion/smooth-scroll'

type Outcome = 'saved' | 'refused' | 'server' | null

/** Heading and explanation beside the form they belong to. */
export function DetailsSection({
  title,
  text,
  children,
}: {
  title: ReactNode
  text: ReactNode
  children: ReactNode
}) {
  return (
    <section className="grid gap-6 border-b py-10 first:pt-0 last:border-0 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
      <div>
        <h2 className="text-title font-medium">{title}</h2>
        <p className="max-w-110 pt-2 text-label text-muted-foreground">
          {text}
        </p>
      </div>
      <div className="max-w-120">{children}</div>
    </section>
  )
}

function Result({
  outcome,
  saved,
  refused,
}: {
  outcome: Outcome
  saved?: ReactNode
  refused?: ReactNode
}) {
  const { errors } = useIntlayer('common')
  const failed = outcome === 'refused' || outcome === 'server'
  return (
    <div className="min-h-8 pt-3 text-label">
      <p role="status">{outcome === 'saved' && saved}</p>
      <p role="alert" className="text-destructive">
        {failed && (outcome === 'refused' ? refused : errors.server)}
      </p>
    </div>
  )
}

export function NameForm({ user }: { user: SessionUser }) {
  const text = useIntlayer('account')
  const router = useRouter()
  const [outcome, setOutcome] = useState<Outcome>(null)
  const form = useForm({
    defaultValues: { name: user.name },
    validators: { onSubmit: changeNameSchema },
    onSubmit: async ({ value }) => {
      setOutcome(null)
      const { name } = changeNameSchema.parse(value)
      const { error } = await authClient.updateUser({ name })
      if (error) {
        setOutcome('server')
        return
      }
      await Promise.all([refreshSession(), router.invalidate()])
      setOutcome('saved')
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
      <form.Field name="name">
        {(field) => (
          <TextField
            field={field}
            label={text.fullName.value}
            autoComplete="name"
          />
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(submitting) => (
          <Button type="submit" variant="outline" disabled={submitting}>
            {text.saveName}
          </Button>
        )}
      </form.Subscribe>
      <Result outcome={outcome} saved={text.nameSaved} />
    </form>
  )
}

export function EmailForm({ user }: { user: SessionUser }) {
  const text = useIntlayer('account')
  const router = useRouter()
  const [outcome, setOutcome] = useState<Outcome>(null)
  const form = useForm({
    defaultValues: { email: user.email },
    validators: { onSubmit: changeEmailSchema },
    onSubmit: async ({ value }) => {
      setOutcome(null)
      const { email } = changeEmailSchema.parse(value)
      if (email !== user.email) {
        const { error } = await authClient.changeEmail({ newEmail: email })
        if (error) {
          setOutcome('server')
          return
        }
        // Better Auth answers "ok" for a taken address too. Only the account
        // itself shows whether the change happened.
        const now = await refreshSession()
        if (now?.email !== email) {
          setOutcome('refused')
          return
        }
        await router.invalidate()
      }
      setOutcome('saved')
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
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(submitting) => (
          <Button type="submit" variant="outline" disabled={submitting}>
            {text.saveEmail}
          </Button>
        )}
      </form.Subscribe>
      <Result
        outcome={outcome}
        saved={text.emailSaved}
        refused={text.emailTaken}
      />
    </form>
  )
}

export function PasswordForm() {
  const text = useIntlayer('account')
  const [outcome, setOutcome] = useState<Outcome>(null)
  const form = useForm({
    defaultValues: { currentPassword: '', newPassword: '' },
    validators: { onSubmit: changePasswordSchema },
    onSubmit: async ({ value }) => {
      setOutcome(null)
      const { error } = await authClient.changePassword({
        ...changePasswordSchema.parse(value),
        revokeOtherSessions: true,
      })
      if (error) {
        setOutcome(error.code === 'INVALID_PASSWORD' ? 'refused' : 'server')
        return
      }
      form.reset()
      setOutcome('saved')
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
      <form.Field name="currentPassword">
        {(field) => (
          <TextField
            field={field}
            code
            label={text.currentPassword.value}
            type="password"
            autoComplete="current-password"
          />
        )}
      </form.Field>
      <form.Field name="newPassword">
        {(field) => (
          <TextField
            field={field}
            code
            label={text.newPassword.value}
            type="password"
            autoComplete="new-password"
          />
        )}
      </form.Field>
      <form.Subscribe selector={(state) => state.isSubmitting}>
        {(submitting) => (
          <Button type="submit" variant="outline" disabled={submitting}>
            {text.changePassword}
          </Button>
        )}
      </form.Subscribe>
      <Result
        outcome={outcome}
        saved={text.passwordChanged}
        refused={text.wrongPassword}
      />
    </form>
  )
}

export function DeleteAccount() {
  const text = useIntlayer('account')
  const dir = dirOf(useSiteLocale())
  const router = useRouter()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [outcome, setOutcome] = useState<Outcome>(null)
  usePausedScroll(open)
  const form = useForm({
    defaultValues: { password: '' },
    validators: { onSubmit: confirmPasswordSchema },
    onSubmit: async ({ value }) => {
      setOutcome(null)
      const { error } = await authClient.deleteUser(value)
      if (error) {
        setOutcome(error.code === 'INVALID_PASSWORD' ? 'refused' : 'server')
        return
      }
      setOpen(false)
      await navigate({ to: '/{-$locale}', replace: true })
      forgetSession()
      router.clearCache()
    },
  })
  return (
    <AlertDialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        setOutcome(null)
        form.reset()
      }}
    >
      <AlertDialog.Trigger
        render={
          <Button
            variant="outline"
            className="border-destructive text-destructive"
          />
        }
      >
        {text.remove}
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className="fixed inset-0 z-50 bg-overlay transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <AlertDialog.Popup
          dir={dir}
          className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] max-w-110 -translate-1/2 overflow-y-auto border bg-card p-6 text-foreground transition-opacity duration-200 outline-none data-ending-style:opacity-0 data-starting-style:opacity-0 lg:p-8"
        >
          <AlertDialog.Title className="font-display text-display-sm">
            {text.removeTitle}
          </AlertDialog.Title>
          <AlertDialog.Description className="pt-2 pb-6 text-body text-muted-foreground">
            {text.removeConfirm}
          </AlertDialog.Description>
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault()
              void form.handleSubmit()
            }}
          >
            <form.Field name="password">
              {(field) => (
                <TextField
                  field={field}
                  code
                  label={text.password.value}
                  type="password"
                  autoComplete="current-password"
                />
              )}
            </form.Field>
            <Result outcome={outcome} refused={text.wrongPassword} />
            <div className="flex flex-col-reverse gap-3 pt-3 lg:flex-row lg:justify-end">
              <AlertDialog.Close render={<Button variant="outline" />}>
                {text.keep}
              </AlertDialog.Close>
              <form.Subscribe selector={(state) => state.isSubmitting}>
                {(submitting) => (
                  <Button type="submit" variant="brand" disabled={submitting}>
                    {text.remove}
                  </Button>
                )}
              </form.Subscribe>
            </div>
          </form>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  )
}
