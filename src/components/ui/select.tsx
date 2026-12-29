import { Select as BaseSelect } from '@base-ui/react/select'
import { Check, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

import { cn } from '#/lib/utils'

import { controlClass } from './input'

type Option<T extends string> = { value: T; label: string }

function Select<T extends string>({
  options,
  value,
  onValueChange,
  placeholder,
  className,
  variant = 'field',
  icon,
  ...trigger
}: {
  options: ReadonlyArray<Option<T>>
  value: T | null
  onValueChange: (value: T) => void
  placeholder?: string
  className?: string
  /** "plain" has no box. It sits in the filter bar. */
  variant?: 'field' | 'plain'
  icon?: ReactNode
  id?: string
  onBlur?: () => void
  'aria-label'?: string
  'aria-labelledby'?: string
  'aria-invalid'?: boolean
  'aria-describedby'?: string
}) {
  return (
    <BaseSelect.Root
      items={options}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next)
      }}
      modal={false}
    >
      <BaseSelect.Trigger
        data-slot="select-trigger"
        className={cn(
          'flex items-center justify-between gap-2 text-start',
          variant === 'field'
            ? controlClass
            : 'h-11 text-label font-medium whitespace-nowrap',
          className,
        )}
        {...trigger}
      >
        <BaseSelect.Value
          placeholder={placeholder}
          className="truncate data-placeholder:text-muted-foreground"
        />
        <BaseSelect.Icon className="shrink-0">
          {icon ?? <ChevronDown className="size-4" aria-hidden />}
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
      <BaseSelect.Portal>
        <BaseSelect.Positioner
          alignItemWithTrigger={false}
          align={variant === 'field' ? 'start' : 'end'}
          sideOffset={4}
          className="z-60"
        >
          <BaseSelect.Popup className="picker max-h-[min(var(--available-height),22rem)] min-w-(--anchor-width) overflow-y-auto border border-input bg-card py-2 text-label outline-none">
            <BaseSelect.List>
              {options.map((option) => (
                <BaseSelect.Item
                  key={option.value}
                  value={option.value}
                  className="flex h-11 cursor-default items-center justify-between gap-6 px-4 outline-none data-highlighted:bg-muted data-selected:font-medium"
                >
                  <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                  <BaseSelect.ItemIndicator>
                    <Check className="size-4" aria-hidden />
                  </BaseSelect.ItemIndicator>
                </BaseSelect.Item>
              ))}
            </BaseSelect.List>
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    </BaseSelect.Root>
  )
}

export { Select }
