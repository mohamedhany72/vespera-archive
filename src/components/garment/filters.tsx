import { ChevronDown, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Button } from '#/components/ui/button'
import { Drawer } from '#/components/ui/drawer'
import { Select } from '#/components/ui/select'
import { SizeOptions } from '#/components/ui/size-options'
import { Swatches } from '#/components/ui/swatches'
import { useSiteLocale } from '#/hooks/use-locale'
import type { Size } from '#/lib/commerce'
import { CATEGORIES, DYES } from '#/lib/commerce'
import { dirOf } from '#/lib/locale'
import { cn } from '#/lib/utils'
import type { CollectionSearch } from '#/lib/validators/catalog'

type Props = {
  search: CollectionSearch
  soldOutSizes: ReadonlyArray<Size>
  onChange: (next: CollectionSearch) => void
}

function useDyeNames() {
  const { dyes } = useIntlayer('common')
  return {
    charcoal: dyes.charcoal.value,
    olive: dyes.olive.value,
    oxblood: dyes.oxblood.value,
    bone: dyes.bone.value,
    ash: dyes.ash.value,
  }
}

function CategoryTabs({ search, onChange }: Omit<Props, 'soldOutSizes'>) {
  const text = useIntlayer('catalog')
  const { categories } = useIntlayer('common')
  return (
    <div
      role="group"
      aria-label={text.category.value}
      className="scrollbar-none flex gap-5 overflow-x-auto lg:gap-6"
      data-base-ui-swipe-ignore="x"
    >
      {[undefined, ...CATEGORIES].map((category) => {
        const active = search.category === category
        return (
          <button
            key={category ?? 'all'}
            type="button"
            aria-pressed={active}
            onClick={() => onChange({ ...search, category })}
            className={cn(
              'h-11 shrink-0 border-b-2 border-transparent text-label',
              active
                ? 'border-foreground font-medium'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {category ? categories[category] : text.all}
          </button>
        )
      })}
    </div>
  )
}

function SortSelect({
  search,
  onChange,
  className,
}: Omit<Props, 'soldOutSizes'> & { className?: string }) {
  const text = useIntlayer('catalog')
  return (
    <Select
      variant="plain"
      aria-label={text.sort.value}
      className={className}
      options={[
        { value: 'newest', label: text.sorts.newest.value },
        { value: 'price-asc', label: text.sorts.priceAsc.value },
        { value: 'price-desc', label: text.sorts.priceDesc.value },
      ]}
      value={search.sort ?? 'newest'}
      onValueChange={(sort) =>
        onChange({ ...search, sort: sort === 'newest' ? undefined : sort })
      }
      icon={<ChevronDown className="size-4" aria-hidden />}
    />
  )
}

/** One row on large screens. Picking the active option again clears it. */
export function FilterBar({ search, soldOutSizes, onChange }: Props) {
  const { colour, size, soldOut } = useIntlayer('common')
  const names = useDyeNames()
  return (
    <div className="hidden items-center justify-between gap-6 border-y py-4 lg:flex">
      <CategoryTabs search={search} onChange={onChange} />
      <div className="flex items-center gap-4">
        <span className="text-label font-medium">{colour}</span>
        <Swatches
          options={DYES}
          value={search.color}
          onSelect={(color) =>
            onChange({
              ...search,
              color: search.color === color ? undefined : color,
            })
          }
          names={names}
          label={colour.value}
        />
      </div>
      <div className="flex items-center gap-4">
        <span className="text-label font-medium">{size}</span>
        <SizeOptions
          value={search.size}
          soldOut={soldOutSizes}
          onSelect={(next) =>
            onChange({
              ...search,
              size: search.size === next ? undefined : next,
            })
          }
          label={size.value}
          soldOutLabel={soldOut.value}
        />
      </div>
      <SortSelect search={search} onChange={onChange} />
    </div>
  )
}

export function FilterSheet({
  search,
  soldOutSizes,
  onChange,
  onClear,
  count,
}: Props & { onClear: () => void; count: number }) {
  const text = useIntlayer('catalog')
  const { colour, size, soldOut, close } = useIntlayer('common')
  const names = useDyeNames()
  const locale = useSiteLocale()
  const [open, setOpen] = useState(false)
  const active = [search.category, search.color, search.size].filter(
    Boolean,
  ).length
  return (
    <div className="flex items-center justify-between border-y py-1 lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className="flex h-11 items-center gap-2 text-label font-medium"
      >
        <SlidersHorizontal className="size-5" strokeWidth={1.5} aria-hidden />
        {active > 0 ? text.filterOn({ count: active }) : text.filter}
      </button>
      <SortSelect search={search} onChange={onChange} />
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title={text.filter.value}
        closeLabel={close.value}
        dir={dirOf(locale)}
        sheetClassName="h-[min(88svh,37rem)]"
        footer={
          <div className="flex gap-3 px-5 py-4" data-base-ui-swipe-ignore>
            <Button variant="outline" className="flex-1" onClick={onClear}>
              {text.clearFilters}
            </Button>
            <Button className="flex-1" onClick={() => setOpen(false)}>
              {text.showPieces({ count })}
            </Button>
          </div>
        }
      >
        <div className="grid gap-6 px-5 py-5">
          <section>
            <h3 className="pb-2 text-label font-medium">{text.category}</h3>
            <CategoryTabs search={search} onChange={onChange} />
          </section>
          <section>
            <h3 className="pb-2 text-label font-medium">{colour}</h3>
            <div
              className="scrollbar-none -mx-1 overflow-x-auto px-1"
              data-base-ui-swipe-ignore="x"
            >
              <Swatches
                showNames
                options={DYES}
                value={search.color}
                onSelect={(color) =>
                  onChange({
                    ...search,
                    color: search.color === color ? undefined : color,
                  })
                }
                names={names}
                label={colour.value}
              />
            </div>
          </section>
          <section>
            <h3 className="pb-2 text-label font-medium">{size}</h3>
            <SizeOptions
              value={search.size}
              soldOut={soldOutSizes}
              onSelect={(next) =>
                onChange({
                  ...search,
                  size: search.size === next ? undefined : next,
                })
              }
              label={size.value}
              soldOutLabel={soldOut.value}
            />
            <p className="min-h-6 pt-3 text-caption text-muted-foreground">
              {soldOutSizes.length === 1 &&
                text.sizeGone({ size: soldOutSizes[0] })}
            </p>
          </section>
        </div>
      </Drawer>
    </div>
  )
}
