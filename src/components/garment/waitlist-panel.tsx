import { useForm } from '@tanstack/react-form'
import { useServerFn } from '@tanstack/react-start'
import { useEffect, useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Button } from '#/components/ui/button'
import { TextField } from '#/components/ui/form-field'
import { useSiteLocale } from '#/hooks/use-locale'
import { apiClient } from '#/lib/api-client'
import type { VariantStock } from '#/lib/functions/catalog'
import { joinRestockWaitlist } from '#/lib/functions/waitlist'
import { waitlistFormSchema } from '#/lib/validators/waitlist'
import { cn } from '#/lib/utils'

type Joined = { email: string; leaveToken: string | null }

const keyOf = (variantId: string) => `vespera-waitlist-${variantId}`

function readJoined(variantId: string): Joined | null {
  try {
    return JSON.parse(localStorage.getItem(keyOf(variantId)) ?? 'null')
  } catch {
    return null
  }
}

/** Mounted with the variant as its key, so each size keeps its own answer. */
export function WaitlistPanel({ variant }: { variant: VariantStock }) {
  const text = useIntlayer('garment')
  const { errors } = useIntlayer('common')
  const locale = useSiteLocale()
  const join = useServerFn(joinRestockWaitlist)
  const [joined, setJoined] = useState<Joined | null>(null)
  const [problem, setProblem] = useState<'server' | 'in_stock' | null>(null)

  // Read after hydration: the server cannot know what this browser joined.
  useEffect(() => setJoined(readJoined(variant.id)), [variant.id])

  const form = useForm({
    defaultValues: { email: '' },
    validators: { onSubmit: waitlistFormSchema },
    onSubmit: async ({ value }) => {
      setProblem(null)
      try {
        const { email } = waitlistFormSchema.parse(value)
        const result = await join({
          data: { variantId: variant.id, email, locale },
        })
        if (!result.ok) {
          setProblem(result.reason === 'in_stock' ? 'in_stock' : 'server')
          return
        }
        const entry = { email, leaveToken: result.leaveToken }
        localStorage.setItem(keyOf(variant.id), JSON.stringify(entry))
        setJoined(entry)
      } catch {
        setProblem('server')
      }
    },
  })

  const leave = async () => {
    setProblem(null)
    try {
      if (joined?.leaveToken) {
        await apiClient.delete('/waitlist', {
          params: { token: joined.leaveToken },
        })
      }
      localStorage.removeItem(keyOf(variant.id))
      setJoined(null)
    } catch {
      setProblem('server')
    }
  }

  // Both states share one grid cell, so the box keeps its size as they fade.
  const layer =
    'col-start-1 row-start-1 transition-opacity duration-250 ease-out'
  return (
    <div className="grid border border-input bg-card p-5">
      <form
        noValidate
        inert={joined !== null}
        className={cn(layer, joined && 'opacity-0')}
        onSubmit={(event) => {
          event.preventDefault()
          void form.handleSubmit()
        }}
      >
        <p className="text-title font-medium">
          {text.waitlistTitle({ size: variant.size })}
        </p>
        <p className="pt-1 pb-4 text-label text-muted-foreground">
          {text.waitlistText}
        </p>
        <form.Field name="email">
          {(field) => (
            <TextField
              field={field}
              code
              label={text.email.value}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="name@example.com"
            />
          )}
        </form.Field>
        <form.Subscribe selector={(state) => state.isSubmitting}>
          {(submitting) => (
            <Button type="submit" className="w-full" disabled={submitting}>
              {text.waitlistSubmit}
            </Button>
          )}
        </form.Subscribe>
        {problem && !joined && (
          <p role="alert" className="pt-3 text-caption text-destructive">
            {problem === 'in_stock' ? text.backInStock : errors.server}
          </p>
        )}
      </form>
      <div
        role="status"
        inert={joined === null}
        className={cn(
          layer,
          'flex flex-col items-start',
          !joined && 'opacity-0',
        )}
      >
        {joined && (
          <>
            <p className="text-title font-medium">
              {text.joinedTitle({ size: variant.size })}
            </p>
            <p className="pt-1 text-label break-words text-muted-foreground">
              {text.joinedText({ email: joined.email })}
            </p>
            {/* Joined before from another browser: there is no token to leave
                with, so no button promises it. */}
            {joined.leaveToken && (
              <Button
                variant="outline"
                className="mt-auto"
                onClick={() => void leave()}
              >
                {text.leaveTheList}
              </Button>
            )}
            {problem && (
              <p role="alert" className="pt-3 text-caption text-destructive">
                {errors.server}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  )
}
