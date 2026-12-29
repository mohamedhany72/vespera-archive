import type { IntlayerConfig } from 'intlayer'
import { Locales } from 'intlayer'

const config: IntlayerConfig = {
  internationalization: {
    locales: [Locales.ENGLISH, Locales.ARABIC],
    defaultLocale: Locales.ENGLISH,
  },
  // The router owns the /ar prefix, so the bundled proxy stays off.
  routing: { mode: 'prefix-no-default', enableProxy: false },
  editor: { enabled: false },
}

export default config
