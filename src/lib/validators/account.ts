import { z } from 'zod'

import { emailField, textField } from './fields'

const password = z
  .string()
  .min(1, 'required')
  .min(8, 'password')
  .max(128, 'password')

/** Checked against the stored one, so any length may be tried. */
const existingPassword = z.string().min(1, 'required').max(128, 'required')

export const signInSchema = z.object({
  name: z.string(),
  email: emailField,
  password,
})
export const signUpSchema = signInSchema.extend({ name: textField(120) })

export const signInSearchSchema = z.object({
  create: z.boolean().optional().catch(undefined),
})

export const changeNameSchema = z.object({ name: textField(120) })
export const changeEmailSchema = z.object({ email: emailField })
export const changePasswordSchema = z.object({
  currentPassword: existingPassword,
  newPassword: password,
})
export const confirmPasswordSchema = z.object({ password: existingPassword })
