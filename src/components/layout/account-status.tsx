import { Link } from '@tanstack/react-router'
import { User } from 'lucide-react'
import { Suspense, lazy } from 'react'
import { useIntlayer } from 'react-intlayer'

import { useSession } from '#/lib/session'
import { cn } from '#/lib/utils'

// Guests never download it.
const AccountMenu = lazy(() => import('./account-menu'))

/**
 * Large screens. It is the first item of a group aligned to the end, so its
 * late arrival and its width move nothing.
 */
export function AccountStatus() {
  const { account } = useIntlayer('common')
  const user = useSession()
  if (user === undefined) return null
  if (user === null) {
    return (
      <Link
        to="/{-$locale}/sign-in"
        className="flex h-11 items-center text-label underline-offset-6 hover:underline"
      >
        {account.signIn}
      </Link>
    )
  }
  return (
    <Suspense
      fallback={
        <Link
          to="/{-$locale}/account"
          className="flex h-11 items-center text-label"
        >
          <span className="max-w-28 truncate pe-5">{user.name}</span>
        </Link>
      }
    >
      <AccountMenu user={user} />
    </Suspense>
  )
}

/** Small screens. The icon is filled for someone signed in. */
export function AccountIcon({ className }: { className?: string }) {
  const { account } = useIntlayer('common')
  const user = useSession()
  return (
    <Link
      to={user ? '/{-$locale}/account' : '/{-$locale}/sign-in'}
      aria-label={
        user
          ? String(account.signedInAs({ name: user.name }))
          : account.signIn.value
      }
      className={className}
    >
      <User
        className={cn('size-5', user && 'fill-current')}
        strokeWidth={1.5}
        aria-hidden
      />
    </Link>
  )
}
