import type { Size } from '#/lib/commerce'
import { SIZES } from '#/lib/commerce'
import { cn } from '#/lib/utils'

function SizeOptions({
  value,
  soldOut,
  onSelect,
  label,
  soldOutLabel,
  allowSoldOut = false,
  className,
}: {
  value: Size | undefined
  soldOut: ReadonlyArray<Size>
  onSelect: (size: Size) => void
  label: string
  soldOutLabel: string
  /** Garment pages let a sold out size be picked, to join its waitlist. */
  allowSoldOut?: boolean
  className?: string
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('flex gap-2', className)}
    >
      {SIZES.map((size) => {
        const gone = soldOut.includes(size)
        const selected = value === size
        return (
          <button
            key={size}
            type="button"
            aria-pressed={selected}
            aria-label={gone ? `${size}, ${soldOutLabel}` : size}
            disabled={gone && !allowSoldOut && !selected}
            onClick={() => onSelect(size)}
            className={cn(
              'h-12 w-14 min-w-0 shrink border border-input text-label font-medium transition-colors',
              !gone && !selected && 'hover:bg-muted',
              !gone &&
                selected &&
                'border-primary bg-primary text-primary-foreground',
              gone && 'struck border-border font-normal text-muted-foreground',
              gone &&
                selected &&
                'border-brand-text shadow-[inset_0_0_0_1px_var(--brand-text)] [--struck:var(--brand-text)]',
            )}
          >
            {size}
          </button>
        )
      })}
    </div>
  )
}

export { SizeOptions }
