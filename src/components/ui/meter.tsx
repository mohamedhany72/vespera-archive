import { cn } from '#/lib/utils'

/** Five steps. The words beside it carry the meaning, so it is decorative. */
function Meter({ level, className }: { level: number; className?: string }) {
  return (
    <span aria-hidden data-meter className={cn('flex h-1 gap-0.5', className)}>
      {[1, 2, 3, 4, 5].map((step) => (
        <span
          key={step}
          className={cn(
            'flex-1',
            step <= level ? 'bg-foreground' : 'bg-border',
          )}
        />
      ))}
    </span>
  )
}

export { Meter }
