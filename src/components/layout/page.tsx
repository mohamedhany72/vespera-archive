import type { ReactNode } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Footer } from './footer'
import { Header } from './header'

export function Page({
  overlay = false,
  footer = true,
  children,
}: {
  /** The header floats over a dark photo until the hero has passed. */
  overlay?: boolean
  footer?: boolean
  children: ReactNode
}) {
  const { skip } = useIntlayer('common')
  return (
    <>
      <a
        href="#main"
        className="fixed start-4 top-4 z-60 -translate-y-24 bg-primary px-4 py-3 text-label text-primary-foreground focus:translate-y-0"
      >
        {skip}
      </a>
      <Header overlay={overlay} />
      <main
        id="main"
        tabIndex={-1}
        className="min-h-[calc(100svh-var(--header))] outline-none"
      >
        {children}
      </main>
      {footer && <Footer />}
    </>
  )
}
