import { Link, useLocation } from '@tanstack/react-router'
import { Menu, Moon, Search, ShoppingBag, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useIntlayer } from 'react-intlayer'

import { useSiteLocale } from '#/hooks/use-locale'
import { useBag } from '#/lib/bag'
import { CATEGORIES } from '#/lib/commerce'
import { otherLocaleHref } from '#/lib/locale'
import { openOverlay } from '#/lib/overlays'
import { toggleTheme } from '#/lib/theme'
import { cn } from '#/lib/utils'

import { AccountIcon, AccountStatus } from './account-status'

// 40px wide and side by side: 20px icons sit 20px apart, as drawn, and the
// targets fill the space between them.
const iconButton = 'flex h-11 w-10 items-center justify-center'

export function ThemeIcon() {
  return (
    <>
      <Moon className="size-5 dark:hidden" strokeWidth={1.5} aria-hidden />
      <Sun className="hidden size-5 dark:block" strokeWidth={1.5} aria-hidden />
    </>
  )
}

/** A full load, so the server sends the right language, direction and fonts. */
export function LanguageLink({ className }: { className?: string }) {
  const { otherLanguage } = useIntlayer('common')
  const href = useLocation({ select: (location) => location.href })
  const other = useSiteLocale() === 'ar' ? 'en' : 'ar'
  return (
    <a
      href={otherLocaleHref(href)}
      hrefLang={other}
      lang={other}
      className={cn(
        // System Arabic: one word is not worth another font file.
        other === 'ar' && 'font-[Tahoma,"Geeza_Pro",sans-serif]',
        className,
      )}
    >
      {otherLanguage}
    </a>
  )
}

export function BagButton() {
  const text = useIntlayer('bag')
  const { count, ready } = useBag()
  return (
    <button
      type="button"
      onClick={() => openOverlay('bag')}
      aria-haspopup="dialog"
      aria-label={String(text.open({ count }))}
      className="flex h-11 items-center gap-1 ps-2.5 text-label"
    >
      <ShoppingBag className="size-5" strokeWidth={1.5} aria-hidden />
      <span
        className={cn('min-w-4 text-start tabular-nums', !ready && 'invisible')}
      >
        {count}
      </span>
    </button>
  )
}

export function Wordmark({ className }: { className?: string }) {
  const { home } = useIntlayer('common')
  return (
    <Link
      to="/{-$locale}"
      aria-label={home.value}
      className={cn(
        'font-wordmark text-[1.75rem] leading-[1.1] whitespace-nowrap max-[22.5rem]:text-[1.25rem] lg:text-[2.25rem]',
        className,
      )}
    >
      Vespera Archive
    </Link>
  )
}

export function Header({ overlay = false }: { overlay?: boolean }) {
  const text = useIntlayer('common')
  const [past, setPast] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('[data-hero]')
    if (!overlay || !hero) return
    const observer = new IntersectionObserver(
      ([entry]) => setPast(!entry.isIntersecting),
      { rootMargin: '-72px 0px 0px 0px' },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [overlay])

  const onImage = overlay && !past
  return (
    <header
      className={cn(
        'inset-x-0 top-0 z-40 border-b transition-colors duration-250',
        overlay ? 'fixed' : 'sticky',
        onImage
          ? // The tint keeps the links readable for the moment before a jump
            // down the page swaps the colours.
            'border-transparent bg-linear-to-b from-black/30 to-transparent text-image-foreground'
          : 'bg-background text-foreground',
      )}
    >
      <div className="relative flex h-[calc(var(--header)-1px)] items-center justify-between px-gutter">
        <div className="-ms-2.5 flex lg:hidden">
          <button
            type="button"
            onClick={() => openOverlay('menu')}
            aria-haspopup="dialog"
            aria-label={text.menu.value}
            className={iconButton}
          >
            <Menu className="size-5" strokeWidth={1.5} aria-hidden />
          </button>
          <AccountIcon className={iconButton} />
        </div>
        <nav aria-label={text.nav.value} className="hidden gap-6 lg:flex">
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to="/{-$locale}/collection"
              search={{ category }}
              className="flex h-11 items-center text-label underline-offset-6 hover:underline"
            >
              {text.categories[category]}
            </Link>
          ))}
          <Link
            to="/{-$locale}/find-order"
            className="flex h-11 items-center text-label underline-offset-6 hover:underline"
          >
            {text.findAnOrder}
          </Link>
        </nav>
        <Wordmark className="absolute top-1/2 left-1/2 -translate-1/2" />
        <div className="flex items-center">
          <div className="me-6 max-lg:hidden">
            <AccountStatus />
          </div>
          <LanguageLink className="me-2.5 hidden h-11 items-center text-label underline-offset-6 hover:underline lg:flex" />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={text.themeSwitch.value}
            className={cn(iconButton, 'max-lg:hidden')}
          >
            <ThemeIcon />
          </button>
          <Link
            to="/{-$locale}/search"
            aria-label={text.search.value}
            className={iconButton}
          >
            <Search className="size-5" strokeWidth={1.5} aria-hidden />
          </Link>
          <BagButton />
        </div>
      </div>
    </header>
  )
}
