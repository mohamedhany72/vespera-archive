import { Button as BaseButton } from '@base-ui/react/button'
import type { VariantProps } from 'class-variance-authority'
import { cva } from 'class-variance-authority'

import { cn } from '#/lib/utils'

const buttonVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-2 text-label font-medium whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-45 data-disabled:pointer-events-none data-disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/85',
        brand: 'bg-brand text-brand-foreground hover:bg-brand-hover',
        outline: 'border border-input hover:bg-muted',
        ghost: 'hover:bg-muted',
        link: 'px-0 underline-offset-4 hover:underline',
        image:
          'bg-image-foreground text-image-primary-foreground hover:bg-image-foreground/85',
        'image-outline':
          'border border-image-foreground text-image-foreground hover:bg-image-foreground hover:text-image-primary-foreground',
      },
      size: {
        default: 'h-12 px-6',
        target: 'h-11 px-0',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

function Button({
  className,
  variant,
  size,
  ...props
}: Omit<BaseButton.Props, 'className'> & {
  className?: string
} & VariantProps<typeof buttonVariants>) {
  return (
    <BaseButton
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
