import { useRouter } from '@tanstack/react-router'
import { useIntlayer } from 'react-intlayer'

import { Button } from '#/components/ui/button'

import { Page } from './page'

export function ErrorPage() {
  const router = useRouter()
  const { errorTitle, errors, tryAgain } = useIntlayer('common')
  return (
    <Page>
      <div role="alert" className="shell pt-10 pb-section lg:pt-24">
        <h1 className="font-display text-display-lg">{errorTitle}</h1>
        <p className="pt-4 pb-8 text-body text-muted-foreground">
          {errors.server}
        </p>
        <Button onClick={() => void router.invalidate()}>{tryAgain}</Button>
      </div>
    </Page>
  )
}
