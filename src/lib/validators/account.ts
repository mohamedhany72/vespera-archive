import { z } from 'zod'

import { emailField, textField } from './fields'

const password = z
  .string()
  .min(1, 'required')
  .min(8, 'password')
  .max(128, 'password')

export const signInSchema = z.object({
  name: z.string(),
  email: emailField,
  password,
})
export const signUpSchema = signInSchema.extend({ name: textField(120) })
