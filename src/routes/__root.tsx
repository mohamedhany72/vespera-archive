import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
  useParams,
} from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { IntlayerProvider } from 'react-intlayer'

import { Overlays } from '#/components/layout/overlays'
import { useSessionSync } from '#/hooks/use-session-sync'
import { dirOf, toLocale } from '#/lib/locale'
import { themeScript } from '#/lib/theme'
import { useSmoothScroll } from '#/motion/smooth-scroll'

import appCss from '../styles.css?url'

const icon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%235e1f24'/%3E%3Cpath d='M8 8l8 17 8-17' fill='none' stroke='%23f4f1ec' stroke-width='2.5'/%3E%3C/svg%3E"

const FONTS = {
  en: ['imbue-latin', 'hanken-grotesk-latin'],
  ar: ['reem-kufi-arabic', 'vazirmatn-arabic'],
}

export const Route = createRootRoute({
  head: ({ matches }) => {
    const params: { locale?: string } | undefined = matches.at(-1)?.params
    return {
      meta: [
        { charSet: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'theme-color',
          content: '#f4f1ec',
          media: '(prefers-color-scheme: light)',
        },
        {
          name: 'theme-color',
          content: '#111110',
          media: '(prefers-color-scheme: dark)',
        },
        { title: 'Vespera Archive' },
      ],
      links: [
        ...FONTS[toLocale(params?.locale)].map((font) => ({
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: `/fonts/${font}.woff2`,
          crossOrigin: 'anonymous' as const,
        })),
        { rel: 'stylesheet', href: appCss },
        { rel: 'icon', href: icon },
      ],
    }
  },
  shellComponent: RootDocument,
  component: Root,
})

function Root() {
  useSmoothScroll()
  useSessionSync()
  return (
    <>
      <Outlet />
      <Overlays />
    </>
  )
}

function RootDocument({ children }: { children: ReactNode }) {
  const locale = toLocale(useParams({ strict: false }).locale)
  return (
    <html lang={locale} dir={dirOf(locale)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <HeadContent />
      </head>
      <body>
        <IntlayerProvider locale={locale}>{children}</IntlayerProvider>
        <Scripts />
      </body>
    </html>
  )
}
