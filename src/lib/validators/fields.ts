import { z } from 'zod'

// Messages are keys of the "errors" dictionary, so both languages share one
// set of rules.
export type ErrorCode =
  'required' | 'email' | 'mobile' | 'orderNumber' | 'express' | 'password'

/** Reads Arabic digits as Western ones and drops spaces and dashes. */
export const latinDigits = (value: string) =>
  value.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))

export function normaliseMobile(value: string) {
  return latinDigits(value)
    .replace(/[\s\-().]/g, '')
    .replace(/^(?:\+|00)20/, '0')
}

const EGYPTIAN_MOBILE = /^01[0125]\d{8}$/

export const localeField = z.enum(['en', 'ar'])

export const emailField = z
  .string()
  .trim()
  .min(1, 'required')
  .max(254, 'email')
  .pipe(z.email('email'))
  .transform((value) => value.toLowerCase())

export const mobileField = z
  .string()
  .trim()
  .min(1, 'required')
  .transform(normaliseMobile)
  .refine((value) => EGYPTIAN_MOBILE.test(value), 'mobile')

export const textField = (max: number) =>
  z.string().trim().min(1, 'required').max(max, 'required')
