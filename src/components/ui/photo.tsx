import type { ComponentProps } from 'react'

import type { PhotoKey } from '#/lib/photos.gen'
import { photos } from '#/lib/photos.gen'
import { cn } from '#/lib/utils'

export const photoSrcSet = (name: PhotoKey, format: 'avif' | 'webp') =>
  photos[name].widths
    .map((width) => `/photos/${name}-${width}.${format} ${width}w`)
    .join(', ')

/** A garment photo. The box takes its colour before the bytes arrive. */
function Photo({
  name,
  alt,
  sizes,
  priority = false,
  className,
  imgClassName,
  ...props
}: {
  name: PhotoKey
  alt: string
  sizes: string
  priority?: boolean
  imgClassName?: string
} & Omit<ComponentProps<'picture'>, 'children'>) {
  const photo = photos[name]
  const fallback = photo.widths[Math.floor(photo.widths.length / 2)]
  return (
    <picture
      className={cn('block overflow-hidden', className)}
      style={{ backgroundColor: photo.color }}
      {...props}
    >
      <source
        type="image/avif"
        srcSet={photoSrcSet(name, 'avif')}
        sizes={sizes}
      />
      <img
        src={`/photos/${name}-${fallback}.webp`}
        srcSet={photoSrcSet(name, 'webp')}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
        className={cn('size-full object-cover', imgClassName)}
      />
    </picture>
  )
}

export { Photo }
