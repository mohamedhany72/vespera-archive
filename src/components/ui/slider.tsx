import { Slider as BaseSlider } from '@base-ui/react/slider'

import { cn } from '#/lib/utils'

function Slider({
  className,
  ...props
}: Omit<BaseSlider.Root.Props, 'className'> & { className?: string }) {
  const values = props.value ?? props.defaultValue ?? 0
  const thumbs = Array.isArray(values) ? values.length : 1
  return (
    <BaseSlider.Root
      data-slot="slider"
      className={cn('w-full', className)}
      {...props}
    >
      <BaseSlider.Control className="flex h-11 w-full touch-none items-center select-none">
        <BaseSlider.Track className="h-1 w-full bg-border">
          <BaseSlider.Indicator className="bg-foreground" />
          {Array.from({ length: thumbs }, (_, index) => (
            <BaseSlider.Thumb
              key={index}
              index={index}
              className="size-5 border border-foreground bg-background"
            />
          ))}
        </BaseSlider.Track>
      </BaseSlider.Control>
    </BaseSlider.Root>
  )
}

export { Slider }
