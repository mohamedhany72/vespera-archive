import type { ComponentProps } from 'react'

import { cn } from '#/lib/utils'

function Label({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label
      data-slot="label"
      className={cn('block text-label font-medium select-none', className)}
      {...props}
    />
  )
}

export { Label }
