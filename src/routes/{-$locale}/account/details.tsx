import { createFileRoute, redirect } from '@tanstack/react-router'
import { getIntlayer } from 'intlayer'
import { useIntlayer } from 'react-intlayer'

import { AccountPage } from '#/components/account/account-page'
import {
  DeleteAccount,
  DetailsSection,
  EmailForm,
  NameForm,
  PasswordForm,
} from '#/components/account/details-forms'
import { getAccount } from '#/lib/functions/account'
import { privateHead, privatePage } from '#/lib/head'
import { toLocale } from '#/lib/locale'

export const Route = createFileRoute('/{-$locale}/account/details')({
  // Better Auth checks the session on every change. This only decides which
  // page to show.
  beforeLoad: async ({ params }) => {
    const user = await getAccount()
    if (!user) throw redirect({ to: '/{-$locale}/sign-in', params })
    return { user }
  },
  loader: ({ context }) => context.user,
  head: ({ params }) =>
    privateHead(
      getIntlayer('common', toLocale(params.locale)).account.details,
      params,
    ),
  headers: privatePage,
  preload: false,
  component: AccountDetails,
})

function AccountDetails() {
  const text = useIntlayer('account')
  const { account } = useIntlayer('common')
  const user = Route.useLoaderData()
  return (
    <AccountPage title={account.details} email={user.email}>
      <DetailsSection title={text.name} text={text.nameText}>
        <NameForm user={user} />
      </DetailsSection>
      <DetailsSection title={text.email} text={text.emailText}>
        <EmailForm user={user} />
      </DetailsSection>
      <DetailsSection title={text.password} text={text.passwordText}>
        <PasswordForm />
      </DetailsSection>
      <DetailsSection title={text.remove} text={text.removeText}>
        <DeleteAccount />
      </DetailsSection>
    </AccountPage>
  )
}
