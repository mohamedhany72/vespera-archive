import { Input as BaseInput } from '@base-ui/react/input'

import { cn } from '#/lib/utils'

const controlClass =
  'h-12 w-full min-w-0 border border-input bg-transparent px-4 text-body outline-none placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:shadow-[inset_0_0_0_1px_var(--foreground)] aria-invalid:border-destructive disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60'

function Input({
  className,
  ...props
}: Omit<BaseInput.Props, 'className'> & { className?: string }) {
  return (
    <BaseInput
      data-slot="input"
      className={cn(controlClass, className)}
      {...props}
    />
  )
}

export { Input, controlClass }
