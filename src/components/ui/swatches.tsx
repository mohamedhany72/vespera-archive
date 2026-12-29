import type { Dye } from '#/lib/commerce'
import { cn } from '#/lib/utils'

function Swatches({
  options,
  value,
  onSelect,
  names,
  label,
  showNames = false,
}: {
  options: ReadonlyArray<Dye>
  value: Dye | undefined
  onSelect: (dye: Dye) => void
  names: Record<Dye, string>
  label: string
  showNames?: boolean
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn('flex', showNames ? 'gap-3' : '-ms-1')}
    >
      {options.map((dye) => (
        <button
          key={dye}
          type="button"
          aria-pressed={value === dye}
          aria-label={names[dye]}
          onClick={() => onSelect(dye)}
          className="group flex min-w-11 flex-col items-center text-caption"
        >
          <span className="flex size-11 items-center justify-center">
            <span className="flex size-9 items-center justify-center group-aria-pressed:border-2 group-aria-pressed:border-foreground">
              <span
                className="size-6.5 border border-input"
                style={{ background: `var(--dye-${dye})` }}
              />
            </span>
          </span>
          {showNames && <span>{names[dye]}</span>}
        </button>
      ))}
    </div>
  )
}

export { Swatches }
