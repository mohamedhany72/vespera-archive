import { Link } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'

import { buttonVariants } from '#/components/ui/button'
import { photoSrcSet } from '#/components/ui/photo'
import { useSiteLocale } from '#/hooks/use-locale'
import { formatPrice } from '#/lib/locale'

const DESKTOP = '(min-width: 64rem)'
const HERO_SIZES = '(min-width: 64rem) max(133.4vw, 213.4vh), max(47vw, 79vh)'

function HeroPhoto({ alt }: { alt: string }) {
  return (
    <picture>
      <source
        media={DESKTOP}
        type="image/avif"
        srcSet={photoSrcSet('hero', 'avif')}
        sizes={HERO_SIZES}
        width={2720}
        height={1530}
      />
      <source
        media={DESKTOP}
        srcSet={photoSrcSet('hero', 'webp')}
        sizes={HERO_SIZES}
        width={2720}
        height={1530}
      />
      <source
        type="image/avif"
        srcSet={photoSrcSet('hero-portrait', 'avif')}
        sizes={HERO_SIZES}
        width={1200}
        height={1530}
      />
      <img
        src="/photos/hero-portrait-900.webp"
        srcSet={photoSrcSet('hero-portrait', 'webp')}
        sizes={HERO_SIZES}
        width={1200}
        height={1530}
        alt={alt}
        fetchPriority="high"
        decoding="async"
        className="hero-photo"
      />
    </picture>
  )
}

export function Hero() {
  const text = useIntlayer('home')
  const locale = useSiteLocale()
  return (
    <section data-hero className="hero hero-track">
      <div className="hero-stage bg-[#1f1c19] text-image-foreground">
        <HeroPhoto alt="" />
        <div className="absolute inset-0 bg-image-scrim" />
        <div data-hero-aperture className="hero-aperture">
          <HeroPhoto alt={text.heroAlt.value} />
        </div>
        <div
          data-hero-scrim
          className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-black/60 to-transparent opacity-0"
        />
        <div
          data-hero-fade
          className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-[#141210] via-[#141210]/80 to-transparent lg:hidden"
        />
        <div
          data-hero-copy
          className="absolute start-gutter end-gutter bottom-8 lg:end-auto lg:bottom-16 lg:max-w-[46cqw]"
        >
          <h1 className="hero-headline max-w-[11ch] font-display lg:max-w-[10.5ch] rtl:max-w-none rtl:text-balance rtl:lg:max-w-none">
            {text.heroTitle}
          </h1>
          <p className="max-w-130 pt-4 text-body lg:pt-8">{text.heroText}</p>
          <div className="flex gap-3 pt-4 lg:pt-8">
            <Link
              to="/{-$locale}/collection"
              search={{ category: 'outerwear' }}
              className={buttonVariants({
                variant: 'image',
                className: 'max-lg:w-full',
              })}
            >
              {text.shopOuterwear}
            </Link>
            <a
              href="#runway"
              className={buttonVariants({
                variant: 'image-outline',
                className: 'max-lg:hidden',
              })}
            >
              {text.seeTheRunway}
            </a>
          </div>
        </div>
        <Link
          to="/{-$locale}/garment/$slug"
          params={{ slug: 'compline-coat' }}
          data-hero-link
          className="absolute bottom-14 hidden text-label lg:block"
          style={{ insetInlineStart: 'calc(65.97cqw + var(--w) / 2 + 2rem)' }}
        >
          <span className="block font-medium">{text.looks.compline.name}</span>
          <span className="tabular-nums">{formatPrice(18_400_00, locale)}</span>
        </Link>
      </div>
    </section>
  )
}
