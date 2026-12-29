import { useIntlayer } from 'react-intlayer'

import type { Size, SizeGuide } from '#/lib/commerce'
import type { SizeRow } from '#/lib/functions/catalog'
import { cn } from '#/lib/utils'

const inches = (cm: number) => Math.round((cm / 2.54) * 10) / 10

export function SizeTable({
  guide,
  rows,
  unit = 'cm',
  selected,
  onSelect,
  labelledBy,
}: {
  guide: SizeGuide
  rows: Array<SizeRow>
  unit?: 'cm' | 'in'
  selected?: Size
  onSelect?: (size: Size) => void
  labelledBy: string
}) {
  const help = useIntlayer('help')
  const { size } = useIntlayer('common')
  const columns =
    guide === 'bottoms'
      ? [help.waist, help.hip, help.rise, help.inseam]
      : [help.chest, help.shoulder, help.sleeve, help.length]
  return (
    <table
      aria-labelledby={labelledBy}
      className="w-full table-fixed text-label tabular-nums"
    >
      <thead>
        <tr className="h-12 border-b border-foreground text-caption text-muted-foreground">
          <th scope="col" className="px-1.5 text-start font-normal">
            {size}
          </th>
          {columns.map((column, index) => (
            <th
              key={index}
              scope="col"
              className="px-1.5 text-start font-normal"
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row.size}
            onClick={onSelect && (() => onSelect(row.size))}
            className={cn(
              'h-12 border-b transition-colors',
              onSelect && 'cursor-pointer hover:bg-muted/60',
              selected === row.size && 'bg-muted font-medium',
            )}
          >
            <th scope="row" className="px-1.5 text-start font-medium">
              {onSelect ? (
                <button
                  type="button"
                  aria-pressed={selected === row.size}
                  className="h-11 w-full text-start"
                >
                  {row.size}
                </button>
              ) : (
                row.size
              )}
            </th>
            {row.values.map((value, index) => (
              <td key={index} className="px-1.5">
                {unit === 'in' ? inches(value) : value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
