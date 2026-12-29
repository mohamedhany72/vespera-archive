export type Locale = 'en' | 'ar'

export const isLocaleParam = (value: string | undefined) =>
  value === undefined || value === 'ar'

export const toLocale = (param: string | undefined): Locale =>
  param === 'ar' ? 'ar' : 'en'

export const dirOf = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')

/** The same page in the other language. English has no prefix. */
export function otherLocaleHref(href: string) {
  const [path = '/', ...rest] = href.split(/(?=[?#])/)
  const suffix = rest.join('')
  if (/^\/ar(\/|$)/.test(path)) return (path.slice(3) || '/') + suffix
  return `/ar${path === '/' ? '' : path}${suffix}`
}

const numbers = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })

export function formatPrice(cents: number, locale: Locale) {
  const amount = numbers.format(cents / 100)
  return locale === 'ar' ? `${amount} ج.م` : `EGP ${amount}`
}

const tag = (locale: Locale) => (locale === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB')
const timeZone = 'Africa/Cairo'

/** "31 December". Takes a plain calendar date such as 2026-12-31. */
export const formatDay = (day: string, locale: Locale) =>
  new Intl.DateTimeFormat(tag(locale), {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${day}T12:00:00Z`))

/** "28 December, 18:40", in Cairo time. */
export function formatMoment(iso: string, locale: Locale) {
  const date = new Date(iso)
  const day = new Intl.DateTimeFormat(tag(locale), {
    day: 'numeric',
    month: 'long',
    timeZone,
  }).format(date)
  return `${day}${locale === 'ar' ? '، ' : ', '}${formatClock(iso)}`
}

export const formatClock = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone,
  }).format(new Date(iso))

/** The calendar date in Cairo, as 2026-12-31. */
export const cairoDay = (date: Date) =>
  new Intl.DateTimeFormat('en-CA', { timeZone }).format(date)
