import { loginUser, registerUser } from '@/services/api/auth.service'
import { loginSchema, signUpSchema } from '@/services/auth/auth-schemas'

export type AuthFormState = {
  message?: string
  errors?: Record<string, string[] | undefined>
  values?: Record<string, string>
  success?: boolean
}

function loginFieldValues(formData: FormData): Record<string, string> {
  return {
    email: String(formData.get('email') ?? ''),
    password: String(formData.get('password') ?? ''),
  }
}

function registerFieldValues(formData: FormData): Record<string, string> {
  return {
    name: String(formData.get('name') ?? ''),
    email: String(formData.get('email') ?? ''),
    password: String(formData.get('password') ?? ''),
    password_confirmation: String(formData.get('password_confirmation') ?? ''),
  }
}

export async function loginFormAction(
  _prevState: AuthFormState | undefined,
  formData: FormData,
): Promise<AuthFormState | undefined> {
  const validated = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
    remember: formData.get('remember') === 'on',
  })

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      values: loginFieldValues(formData),
    }
  }

  try {
    const result = await loginUser(validated.data)
    if (!result.success) {
      return {
        message: result.message,
        errors: result.errors,
        values: loginFieldValues(formData),
      }
    }

    return { success: true, message: result.message ?? 'Login successful' }
  } catch {
    return {
      message: 'Something went wrong. Please try again.',
      values: loginFieldValues(formData),
    }
  }
}

export async function registerFormAction(
  _prevState: AuthFormState | undefined,
  formData: FormData,
): Promise<AuthFormState | undefined> {
  const validated = signUpSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
    password_confirmation: formData.get('password_confirmation'),
  })

  if (!validated.success) {
    return {
      errors: validated.error.flatten().fieldErrors,
      values: registerFieldValues(formData),
    }
  }

  try {
    const result = await registerUser(validated.data)
    if (!result.success) {
      return {
        message: result.message,
        errors: result.errors,
        values: registerFieldValues(formData),
        success: false,
      }
    }

    return { success: true, message: result.message ?? 'Account created' }
  } catch {
    return {
      message: 'Something went wrong. Please try again.',
      values: registerFieldValues(formData),
      success: false,
    }
  }
}