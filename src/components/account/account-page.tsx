import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useIntlayer } from 'react-intlayer'

import { Page } from '#/components/layout/page'
import { Button } from '#/components/ui/button'
import { useSignOut } from '#/hooks/use-sign-out'

const tab =
  'flex h-11 items-center border-b-2 border-transparent text-label text-muted-foreground hover:text-foreground aria-[current=page]:border-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground'

/** Title, sign-out and the links between the account pages. */
export function AccountPage({
  title,
  email,
  children,
}: {
  title: ReactNode
  email: string
  children: ReactNode
}) {
  const { account } = useIntlayer('common')
  const { signedInAs } = useIntlayer('order')
  const signOut = useSignOut()
  return (
    <Page>
      <div className="shell pt-10 pb-section lg:pt-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h1 className="font-display text-display-md lg:text-display-lg">
              {title}
            </h1>
            <p className="pt-2 text-body wrap-anywhere text-muted-foreground">
              {signedInAs({ email })}
            </p>
          </div>
          <Button variant="outline" onClick={() => void signOut()}>
            {account.signOut}
          </Button>
        </div>
        <nav
          aria-label={account.pages.value}
          className="mt-8 mb-10 flex gap-6 border-b"
        >
          <Link
            to="/{-$locale}/account"
            activeOptions={{ exact: true }}
            className={tab}
          >
            {account.orders}
          </Link>
          <Link to="/{-$locale}/account/details" className={tab}>
            {account.details}
          </Link>
        </nav>
        <div>{children}</div>
      </div>
    </Page>
  )
}
