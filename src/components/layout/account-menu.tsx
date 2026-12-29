import { Menu } from '@base-ui/react/menu'
import { Link } from '@tanstack/react-router'
import { ChevronDown } from 'lucide-react'
import { useIntlayer } from 'react-intlayer'

import { useSignOut } from '#/hooks/use-sign-out'
import type { SessionUser } from '#/lib/session'

const item =
  'flex h-11 w-full cursor-default items-center px-4 outline-none data-highlighted:bg-muted'

export default function AccountMenu({ user }: { user: SessionUser }) {
  const { account } = useIntlayer('common')
  const signOut = useSignOut()
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={String(account.signedInAs({ name: user.name }))}
        className="flex h-11 items-center gap-1 text-label"
      >
        <bdi className="max-w-28 truncate">{user.name}</bdi>
        <ChevronDown className="size-4" strokeWidth={1.5} aria-hidden />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={4} className="z-60">
          <Menu.Popup className="picker w-60 border border-input bg-card py-2 text-label text-foreground outline-none">
            <div className="mb-2 border-b px-4 pt-1 pb-3">
              <p className="truncate font-medium">
                <bdi>{user.name}</bdi>
              </p>
              <p className="truncate text-caption text-muted-foreground">
                <bdi>{user.email}</bdi>
              </p>
            </div>
            <Menu.LinkItem
              closeOnClick
              className={item}
              render={<Link to="/{-$locale}/account" />}
            >
              {account.orders}
            </Menu.LinkItem>
            <Menu.LinkItem
              closeOnClick
              className={item}
              render={<Link to="/{-$locale}/account/details" />}
            >
              {account.details}
            </Menu.LinkItem>
            <Menu.Item className={item} onClick={() => void signOut()}>
              {account.signOut}
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  )
}
