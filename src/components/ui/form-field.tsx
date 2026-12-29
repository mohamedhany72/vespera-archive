import type { AnyFieldApi } from '@tanstack/react-form'
import type { ComponentProps, ReactNode } from 'react'
import { useId } from 'react'
import { useIntlayer } from 'react-intlayer'

import type { ErrorCode } from '#/lib/validators/fields'

import { Input } from './input'
import { Label } from './label'

function useFieldError(field: AnyFieldApi) {
  const { errors } = useIntlayer('common')
  const first = field.state.meta.errors[0] as { message?: string } | undefined
  if (!first) return null
  const code = (first.message ?? 'required') as ErrorCode
  return code in errors ? errors[code].value : errors.required.value
}

/** Label, control and message. The message line is always there, so an error
 * never pushes the fields below it. */
function Field({
  field,
  label,
  children,
}: {
  field: AnyFieldApi
  label: string
  children: (control: {
    id: string
    'aria-invalid': boolean
    'aria-describedby': string
  }) => ReactNode
}) {
  const id = useId()
  const error = useFieldError(field)
  return (
    <div className="min-w-0">
      <Label htmlFor={id} className="mb-2">
        {label}
      </Label>
      {children({
        id,
        'aria-invalid': error !== null,
        'aria-describedby': `${id}-error`,
      })}
      <p
        id={`${id}-error`}
        role="alert"
        className="min-h-[calc(var(--caption-lh)+0.25rem)] pt-1 text-caption text-destructive"
      >
        {error}
      </p>
    </div>
  )
}

function TextField({
  field,
  label,
  code = false,
  ...input
}: {
  field: AnyFieldApi
  label: string
  /** Emails, numbers and codes read left to right in Arabic too. */
  code?: boolean
} & Pick<
  ComponentProps<'input'>,
  'type' | 'inputMode' | 'autoComplete' | 'placeholder' | 'autoCapitalize'
>) {
  return (
    <Field field={field} label={label}>
      {(control) => (
        <Input
          {...control}
          {...input}
          dir={code ? 'ltr' : undefined}
          className={code ? 'rtl:text-right' : undefined}
          name={field.name}
          value={field.state.value as string}
          onValueChange={(value) => field.handleChange(value)}
          onBlur={field.handleBlur}
        />
      )}
    </Field>
  )
}

export { Field, TextField }
