import { Switch as BaseSwitch } from '@base-ui/react/switch'

import { cn } from '#/lib/utils'

function Switch({
  className,
  ...props
}: Omit<BaseSwitch.Root.Props, 'className'> & { className?: string }) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={cn(
        'inline-flex h-6 w-11 shrink-0 items-center border border-input p-0.5 transition-colors data-checked:border-primary data-checked:bg-primary data-disabled:opacity-45',
        className,
      )}
      {...props}
    >
      <BaseSwitch.Thumb className="size-4.5 bg-foreground transition-transform data-checked:translate-x-5 data-checked:bg-primary-foreground rtl:data-checked:-translate-x-5" />
    </BaseSwitch.Root>
  )
}

export { Switch }
