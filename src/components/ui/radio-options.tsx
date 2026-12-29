import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'

type Option<T extends string> = {
  value: T
  label: string
  note: string
  price?: string
  disabled?: boolean
}

function RadioOptions<T extends string>({
  options,
  value,
  onValueChange,
  labelledBy,
}: {
  options: Array<Option<T>>
  value: T
  onValueChange: (value: T) => void
  labelledBy: string
}) {
  return (
    <RadioGroup
      value={value}
      onValueChange={(next) => onValueChange(next)}
      aria-labelledby={labelledBy}
      className="grid gap-4"
    >
      {options.map((option) => (
        <label
          key={option.value}
          className="flex gap-3 border border-input p-4 text-label transition-colors has-data-checked:border-foreground has-data-checked:shadow-[inset_0_0_0_1px_var(--foreground)] has-data-disabled:opacity-45"
        >
          <Radio.Root
            value={option.value}
            disabled={option.disabled}
            className="flex size-5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-input data-checked:border-brand"
          >
            <Radio.Indicator className="size-2.5 rounded-full bg-brand data-unchecked:hidden" />
          </Radio.Root>
          <span className="flex-1">
            <span className="block font-medium">{option.label}</span>
            <span className="block text-caption text-muted-foreground">
              {option.note}
            </span>
          </span>
          {option.price && (
            <span className="font-medium tabular-nums">{option.price}</span>
          )}
        </label>
      ))}
    </RadioGroup>
  )
}

export { RadioOptions }
